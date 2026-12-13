import assert from "node:assert/strict";
import { existsSync } from "node:fs";
// The guide section is static data plus statically generated pages. This gate
// checks the data before the build (no server) and the rendered pages after it
// (QA_BASE_URL is set by CI), so a new guide cannot ship half-wired.
import { blogChrome, blogPosts, faqJsonLd, guideCategoryPath, GUIDE_CATEGORIES, howToJsonLd, postPath, postsInCategory, sortedPosts } from "../lib/content/blog.ts";

const slugs = blogPosts.map((post) => post.slug);
assert.equal(new Set(slugs).size, slugs.length, "unique slugs");
for (const post of blogPosts) {
  assert.match(post.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/, post.slug);
  assert.ok(post.title.length > 8, post.slug);
  assert.ok(post.description.length > 50, post.slug);
  assert.ok(post.summary.length >= 3, `${post.slug}: summary`);
  assert.ok(post.safety.length >= 2, `${post.slug}: safety`);
  assert.ok(post.sections.length >= 4, `${post.slug}: sections`);
  assert.ok(post.faq.length >= 3, `${post.slug}: faq`);
  assert.ok(post.sources.length >= 2, `${post.slug}: sources`);
  assert.equal(new Set(post.sections.map((section) => section.id)).size, post.sections.length, `${post.slug}: duplicate section id`);
  assert.ok(post.howTo?.steps.length >= 4, `${post.slug}: howTo steps`);
  for (const related of post.related) assert.ok(slugs.includes(related), `${post.slug} -> ${related}`);
  assert.match(post.image?.src ?? "", /^\/blog\/[a-z0-9-]+\.svg$/, `${post.slug}: image`);
  assert.ok(post.image.alt.length > 10, `${post.slug}: image alt`);
  assert.ok(existsSync(`public${post.image.src}`), `${post.slug}: image file missing`);
  assert.ok(post.hashtags.length >= 5 && post.hashtags.length <= 8, `${post.slug}: hashtags`);
  const blocks = post.sections.flatMap((section) => section.blocks);
  assert.ok(blocks.some((block) => block.type === "table"), `${post.slug}: table`);
  for (const block of blocks) {
    if (block.type === "figure") {
      assert.ok(existsSync(`public${block.image.src}`), `${post.slug}: figure file ${block.image.src}`);
      assert.ok(block.image.alt.length > 10, `${post.slug}: figure alt`);
    }
    if (block.type === "links") {
      assert.ok(block.items.length >= 1, `${post.slug}: links block`);
      for (const item of block.items) assert.ok(item.href.startsWith("/") || item.href.startsWith("https://"), `${post.slug}: link target ${item.href}`);
    }
  }
  if (post.recommends) {
    assert.ok(post.recommendsHeading, `${post.slug}: recommends heading`);
    assert.ok(post.recommends.length >= 1, `${post.slug}: recommends empty`);
    for (const card of post.recommends) {
      // A card needs the service's real screen and its own logo, not a text box.
      assert.ok(existsSync(`public${card.screenshot.src}`), `${post.slug}: card screenshot ${card.screenshot.src}`);
      assert.ok(existsSync(`public${card.logo.src}`), `${post.slug}: card logo ${card.logo.src}`);
      assert.ok(card.logo.src.endsWith(".png"), `${post.slug}: card logo must be png`);
    }
    assert.ok(!JSON.stringify(post.recommends).toLowerCase().includes("ohmyrental"), `${post.slug}: ohmyrental excluded`);
  }
  const article = JSON.stringify(post);
  for (const banned of ["무조건", "100% 보장", "최저가", "영구 보장"]) assert.ok(!article.includes(banned), `${post.slug}: ${banned}`);
}
const sorted = sortedPosts();
for (let index = 1; index < sorted.length; index++) assert.ok(sorted[index - 1].reviewedAt >= sorted[index].reviewedAt, "newest first");
assert.ok(blogChrome.disclosure.includes("제조사"), "manufacturer disclaimer present");
for (const post of blogPosts) {
  const howTo = howToJsonLd(post);
  assert.equal(howTo["@type"], "HowTo");
  assert.equal(howTo.step.length, post.howTo.steps.length);
  const faq = faqJsonLd(post);
  assert.equal(faq.mainEntity.length, post.faq.length);
}
console.log(`Blog data PASS: ${blogPosts.length} guides, ${blogPosts.reduce((sum, post) => sum + post.sections.length, 0)} sections, ${blogPosts.reduce((sum, post) => sum + post.faq.length, 0)} FAQ answers.`);

const base = process.env.QA_BASE_URL ?? "http://127.0.0.1:3017";
if (process.argv.includes("--static-only")) process.exit(0);

async function html(path) {
  const response = await fetch(`${base}${path}`);
  assert.equal(response.status, 200, `${path}: ${response.status}`);
  return response.text();
}

const markup = (source) => [...source.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((match) => JSON.parse(match[1]));
const decode = (value) => value.replaceAll("&amp;", "&").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&#x27;", "'").replaceAll("&quot;", '"');

const index = await html("/blog");
const indexTypes = markup(index).map((item) => item["@type"]);
assert.deepEqual(indexTypes, ["Blog"], "/blog: Blog markup");
const indexData = markup(index)[0];
assert.equal(indexData.blogPost.length, blogPosts.length, "/blog: every guide listed in markup");
assert.ok(!/<meta name="robots" content="[^"]*noindex/.test(index), "/blog: indexable");
for (const post of blogPosts) assert.ok(index.includes(postPath(post.slug)), `/blog: link to ${post.slug}`);

for (const post of blogPosts) {
  const page = await html(postPath(post.slug));
  const blocks = markup(page);
  const types = blocks.map((item) => item["@type"]);
  for (const required of ["Article", "BreadcrumbList", "FAQPage"]) assert.ok(types.includes(required), `${post.slug}: ${required}`);
  const article = blocks.find((item) => item["@type"] === "Article");
  assert.equal(decode(article.headline), post.title, `${post.slug}: headline`);
  assert.ok(article.mainEntityOfPage["@id"].endsWith(postPath(post.slug)), `${post.slug}: canonical id`);
  assert.ok(!/<meta name="robots" content="[^"]*noindex/.test(page), `${post.slug}: indexable`);
  assert.ok(page.includes(blogChrome.summaryTitle), `${post.slug}: summary block`);
  assert.ok(page.includes(blogChrome.safetyTitle), `${post.slug}: safety block`);
  assert.ok(page.includes(blogChrome.faqTitle), `${post.slug}: FAQ block`);
  for (const section of post.sections) assert.ok(page.includes(`id="${section.id}"`), `${post.slug}: section ${section.id}`);
  const anchors = [...page.matchAll(/href="#([a-z0-9-]+)"/g)].map((match) => match[1]);
  for (const section of post.sections) assert.ok(anchors.includes(section.id), `${post.slug}: TOC ${section.id}`);
  assert.ok(page.includes(blogChrome.disclosure), `${post.slug}: disclosure`);
  assert.ok(page.includes(post.image.src), `${post.slug}: hero image`);
  for (const block of post.sections.flatMap((section) => section.blocks)) {
    if (block.type === "figure") assert.ok(page.includes(block.image.src), `${post.slug}: figure ${block.image.src}`);
  }
  for (const card of post.recommends ?? []) {
    assert.ok(page.includes(card.screenshot.src), `${post.slug}: card screenshot rendered`);
    assert.ok(page.includes(card.logo.src), `${post.slug}: card logo rendered`);
  }
  for (const tag of post.hashtags) assert.ok(page.includes(tag), `${post.slug}: hashtag ${tag}`);
  assert.ok(page.includes("<table"), `${post.slug}: table markup`);
  assert.ok(page.includes("/en/fixes"), `${post.slug}: link back to fixes`);
}

const sitemap = await fetch(`${base}/sitemap.xml`).then((response) => response.text());
assert.ok(sitemap.includes("/blog</loc>"), "sitemap: /blog");
for (const post of blogPosts) assert.ok(sitemap.includes(`${postPath(post.slug)}</loc>`), `sitemap: ${post.slug}`);

// Every guide directory is a real page: 200, CollectionPage markup with its own
// canonical url, indexable, and a link to each guide filed under it.
for (const category of GUIDE_CATEGORIES) {
  const posts = postsInCategory(category.slug);
  assert.ok(posts.length >= 1, `${category.slug}: empty directory`);
  assert.ok(sitemap.includes(`${guideCategoryPath(category.slug)}</loc>`), `sitemap: ${guideCategoryPath(category.slug)}`);
  const page = await html(guideCategoryPath(category.slug));
  const blocks = markup(page);
  const collection = blocks.find((item) => item["@type"] === "CollectionPage");
  assert.ok(collection, `${category.slug}: CollectionPage markup`);
  assert.equal(decode(collection.name), `${category.name} ${blogChrome.guideLabel}`, `${category.slug}: collection name`);
  assert.ok(collection.url.endsWith(guideCategoryPath(category.slug)), `${category.slug}: canonical url`);
  assert.equal(collection.hasPart.length, posts.length, `${category.slug}: every guide in markup`);
  assert.ok(!/<meta name="robots" content="[^"]*noindex/.test(page), `${category.slug}: indexable`);
  assert.ok(page.includes(blogChrome.crumbLabel), `${category.slug}: breadcrumb label`);
  for (const post of posts) assert.ok(page.includes(postPath(post.slug)), `${category.slug}: link to ${post.slug}`);
}

console.log(`Blog rendered PASS: index, ${GUIDE_CATEGORIES.length} directories, ${blogPosts.length} guides, Article/BreadcrumbList/HowTo/FAQPage/CollectionPage markup, TOC anchors, disclaimers and sitemap URLs.`);
