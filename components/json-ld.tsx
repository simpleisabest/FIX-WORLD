// Structured data is built from the static guide data in lib/content/blog.ts and is
// never user input, so serialising it into a script tag is the intended use here.
export function JsonLd({ data }: { data: unknown }) {
  const json = JSON.stringify(data).replaceAll("<", "\\u003c");
  // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD built from typed guide data
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
