/**
 * FIX WORLD™ 법적 문서.
 *
 * 이 파일은 화면 문구가 아니라 문서 본문 데이터다. 문장은 여기 한 곳에서만 고친다.
 * 한국어가 정본이고, 영어와 일본어는 정본을 옮긴 번역본이다. 그 밖의 로케일은 영어 정본을 보여 준다.
 *
 * 무료 정보성 도구이므로 사업자등록번호·통신판매업 신고번호·개인 전화번호는 넣지 않는다.
 * 문의 창구는 support@bizaito.com 하나로 통일한다(받은 메일은 운영자 메일함으로 전달된다).
 */

export type LegalSection = { heading: string; paragraphs: string[] };
export type LegalKind = "privacy" | "terms";
export type LegalLanguage = "ko" | "en" | "ja";

export type LegalDoc = {
  title: string;
  /** 문서 제목 뒤에 붙는 한 줄 설명. 검색 결과 소개문으로 쓰인다(50~170자). */
  metaDescription: string;
  updated: string;
  intro: string;
  labels: { privacy: string; terms: string; home: string; effective: string; contents: string; contact: string };
  sections: LegalSection[];
  contactHeading: string;
  contactLines: string[];
};

const UPDATED = "2026-12-15";
const CONTACT_EMAIL = "support@bizaito.com";

const privacyKo: LegalDoc = {
  title: "개인정보처리방침",
  metaDescription:
    "FIX WORLD™가 어떤 정보를 받고 어떤 정보를 받지 않는지, 보관 기간과 파기 방법, 이용자의 권리와 문의 창구를 한 페이지에 정리했습니다.",
  updated: UPDATED,
  intro:
    "FIX WORLD™는 기기 고장 증상을 입력하면 점검 순서와 수리 안내를 보여 주는 무료 서비스입니다. 회원가입과 로그인이 없고, 증상에 입력한 내용은 서버로 보내지 않습니다.",
  labels: { privacy: "개인정보처리방침", terms: "이용약관", home: "홈으로", effective: "시행일", contents: "목차", contact: "문의" },
  sections: [
    {
      heading: "1. 수집하는 정보",
      paragraphs: [
        "증상 설명, 기기·모델명, 첨부한 사진이나 파일은 이용자의 브라우저 안에서만 처리되며 FIX WORLD™ 서버로 전송되거나 저장되지 않습니다.",
        "서비스 운영을 위해 접속 일시, 방문한 페이지, 브라우저와 기기 정보, 유입 경로, 화면 설정(언어·테마)을 수집합니다. 이 정보에는 이름·전화번호·이메일 같은 개인을 알아볼 수 있는 값이 포함되지 않습니다.",
        "광고 게재를 위해 Google AdSense가 쿠키를 사용할 수 있습니다. Google의 광고 쿠키 사용 방식은 Google 정책을 따릅니다.",
      ],
    },
    {
      heading: "2. 이용 목적",
      paragraphs: [
        "페이지 제공과 보안 유지, 어떤 안내가 실제로 도움이 되었는지 확인하는 통계, 광고 게재에만 사용합니다. 그 밖의 목적으로 사용하지 않습니다.",
      ],
    },
    {
      heading: "3. 보관 기간과 파기",
      paragraphs: [
        "접속·이용 통계는 수집한 날부터 최대 1년 보관한 뒤 파기합니다. 브라우저에 저장된 설정값은 이용자가 언제든 지울 수 있습니다.",
        "전자적 기록은 복구할 수 없는 방법으로 삭제합니다.",
      ],
    },
    {
      heading: "4. 처리 위탁과 국외 이전",
      paragraphs: [
        "호스팅과 콘텐츠 전송, 통계 저장에 Cloudflare, Inc.와 자체 통계 서버(stats.bizaito.com)를 사용하고, 광고 게재는 Google LLC(AdSense)가 처리합니다. 각 사업자는 자기 약관과 개인정보 정책에 따라 정보를 처리합니다.",
        "국외 이전이 발생하는 경우 이전받는 자, 이전 항목, 국가, 목적, 방법, 보관 기간을 이 방침에 적습니다.",
      ],
    },
    {
      heading: "5. 쿠키와 브라우저 저장소",
      paragraphs: [
        "언어와 화면 테마 설정은 이용자의 브라우저 저장소에만 저장하며 서버로 보내지 않습니다. 브라우저 설정에서 언제든 지울 수 있습니다.",
        "자체 통계는 쿠키 없이 방문과 이탈만 셉니다. Google AdSense는 광고 게재와 측정을 위해 쿠키를 사용할 수 있고, 광고 맞춤설정은 adssettings.google.com에서 끌 수 있습니다.",
      ],
    },
    {
      heading: "6. 이용자의 권리",
      paragraphs: [
        "이용자는 자신의 정보에 대한 열람·정정·삭제·처리 정지를 요청할 수 있습니다. 아래 문의 창구로 보내 주시면 본인 확인 후 지체 없이 처리합니다.",
      ],
    },
    {
      heading: "7. 아동의 개인정보",
      paragraphs: ["이 서비스는 만 14세 미만 아동을 대상으로 하지 않으며, 아동의 개인정보를 알면서 수집하지 않습니다."],
    },
    {
      heading: "8. 개인정보 보호 책임자",
      paragraphs: [
        "개인정보 처리에 관한 문의와 권리 행사는 아래 문의 창구로 받습니다. 접수된 요청은 운영사가 직접 확인하고 처리합니다.",
        "권리 침해 상담이 필요하면 개인정보침해신고센터(privacy.kisa.or.kr, 국번 없이 118)에 문의할 수 있습니다.",
      ],
    },
    {
      heading: "9. 방침의 변경",
      paragraphs: ["이 방침이 바뀌면 시행 7일 전에 서비스 화면에 알립니다. 이용자에게 불리한 변경은 30일 전에 알립니다."],
    },
  ],
  contactHeading: "운영 정보",
  contactLines: ["운영: 비자이토(BIZAITO)", `문의: ${CONTACT_EMAIL}`],
};

const privacyEn: LegalDoc = {
  title: "Privacy Policy",
  metaDescription:
    "What FIX WORLD™ collects and what it never collects, how long data is kept, how it is deleted, and where to send a privacy request.",
  updated: UPDATED,
  intro:
    "FIX WORLD™ is a free service that turns a reported fault into a diagnostic checklist and repair guidance. There are no accounts and no sign-in, and what you type is not sent to our server.",
  labels: { privacy: "Privacy Policy", terms: "Terms of Service", home: "Home", effective: "Effective", contents: "Contents", contact: "Contact" },
  sections: [
    {
      heading: "1. What we collect",
      paragraphs: [
        "The symptom description, device or model, and any photo or file you attach are processed only in your browser. They are not uploaded to or stored on FIX WORLD™ servers.",
        "We collect the time of access, pages visited, browser and device information, referral source, and display preferences such as language and theme. These do not include your name, phone number or email address.",
        "Google AdSense may set cookies to serve ads, under Google's own policies.",
      ],
    },
    {
      heading: "2. Why we use it",
      paragraphs: [
        "To deliver pages, keep the service secure, understand which guidance is actually useful, and serve advertising. We do not use it for any other purpose.",
      ],
    },
    {
      heading: "3. Retention and deletion",
      paragraphs: [
        "Access and usage statistics are kept for up to one year from collection and then deleted. Preferences stored in your browser can be cleared at any time.",
        "Electronic records are deleted in a way that cannot be recovered.",
      ],
    },
    {
      heading: "4. Processors and international transfers",
      paragraphs: [
        "Hosting, content delivery and statistics storage use Cloudflare, Inc. and our own statistics endpoint (stats.bizaito.com). Advertising is served by Google LLC (AdSense). Each provider processes data under its own terms and privacy policy.",
        "Where a transfer crosses borders, this policy states the recipient, the data, the country, the purpose, the method and the retention period.",
      ],
    },
    {
      heading: "5. Cookies and browser storage",
      paragraphs: [
        "Language and theme preferences are stored only in your browser and are not sent to a server. You can delete them in your browser settings at any time.",
        "Our own statistics count visits and exits without cookies. Google AdSense may use cookies to serve and measure ads; you can turn off ad personalisation at adssettings.google.com.",
      ],
    },
    {
      heading: "6. Your rights",
      paragraphs: [
        "You can ask to access, correct or delete your information, or to restrict its processing. Write to the contact below and we will verify and act without undue delay.",
      ],
    },
    {
      heading: "7. Children",
      paragraphs: ["The service is not directed at children under 14 and does not knowingly collect their personal information."],
    },
    {
      heading: "8. Privacy contact",
      paragraphs: [
        "Questions about personal data and requests to exercise your rights go to the contact below. The operator reviews and handles every request directly.",
        "For counselling on privacy rights you may also contact the Korea Internet & Security Agency's Privacy Report Centre (privacy.kisa.or.kr, dial 118 in Korea).",
      ],
    },
    {
      heading: "9. Changes",
      paragraphs: ["We post changes on the service at least 7 days before they take effect, and 30 days ahead for changes that disadvantage users."],
    },
  ],
  contactHeading: "Operator",
  contactLines: ["Operated by BIZAITO", `Contact: ${CONTACT_EMAIL}`],
};

const privacyJa: LegalDoc = {
  title: "プライバシーポリシー",
  metaDescription:
    "FIX WORLD™が受け取る情報と受け取らない情報、保存期間と削除の方法、利用者の権利とお問い合わせ窓口を1ページにまとめています。",
  updated: UPDATED,
  intro:
    "FIX WORLD™は、機器の不具合の症状を入力すると点検手順と修理の案内を表示する無料サービスです。会員登録やログインはなく、入力した内容がサーバーへ送信されることはありません。",
  labels: { privacy: "プライバシーポリシー", terms: "利用規約", home: "ホームへ", effective: "施行日", contents: "目次", contact: "お問い合わせ" },
  sections: [
    {
      heading: "1. 取得する情報",
      paragraphs: [
        "症状の説明、機器・型番、添付した写真やファイルは利用者のブラウザ内だけで処理され、FIX WORLD™のサーバーへ送信・保存されることはありません。",
        "サービス運営のため、アクセス日時、閲覧したページ、ブラウザと端末の情報、流入経路、表示設定（言語・テーマ）を取得します。氏名・電話番号・メールアドレスなど個人を特定できる情報は含まれません。",
        "広告配信のため、Google AdSense が Cookie を使用することがあります。Google の広告 Cookie の取り扱いは Google のポリシーに従います。",
      ],
    },
    {
      heading: "2. 利用目的",
      paragraphs: [
        "ページの提供とセキュリティの維持、どの案内が実際に役立ったかを確認する統計、広告の配信にのみ利用します。それ以外の目的には利用しません。",
      ],
    },
    {
      heading: "3. 保存期間と削除",
      paragraphs: [
        "アクセス・利用統計は取得日から最大1年間保存した後に削除します。ブラウザに保存された設定値は、利用者がいつでも削除できます。",
        "電子的な記録は復元できない方法で削除します。",
      ],
    },
    {
      heading: "4. 委託と国外移転",
      paragraphs: [
        "ホスティングとコンテンツ配信、統計の保存に Cloudflare, Inc. と自社統計サーバー（stats.bizaito.com）を利用し、広告配信は Google LLC（AdSense）が処理します。各事業者は自らの規約とプライバシーポリシーに従って情報を取り扱います。",
        "国外への移転が発生する場合は、移転先、移転する項目、国、目的、方法、保存期間を本ポリシーに記載します。",
      ],
    },
    {
      heading: "5. Cookie とブラウザ保存領域",
      paragraphs: [
        "言語と表示テーマの設定は利用者のブラウザ内にのみ保存され、サーバーへは送信されません。ブラウザの設定からいつでも削除できます。",
        "自社統計は Cookie を使わずに訪問と離脱のみを数えます。Google AdSense は広告の配信と測定のために Cookie を使用することがあり、広告のカスタマイズは adssettings.google.com で停止できます。",
      ],
    },
    {
      heading: "6. 利用者の権利",
      paragraphs: [
        "利用者は自身の情報の開示・訂正・削除・処理の停止を求めることができます。下記の窓口へご連絡いただければ、本人確認のうえ遅滞なく対応します。",
      ],
    },
    {
      heading: "7. 子どもの個人情報",
      paragraphs: ["本サービスは14歳未満の子どもを対象としておらず、子どもの個人情報を承知のうえで取得することはありません。"],
    },
    {
      heading: "8. 個人情報の相談窓口",
      paragraphs: [
        "個人情報の取り扱いに関するお問い合わせと権利行使は、下記の窓口で受け付けます。届いた依頼は運営者が直接確認して対応します。",
        "韓国にお住まいの方は、個人情報侵害申告センター（privacy.kisa.or.kr、局番なし118）にもご相談いただけます。",
      ],
    },
    {
      heading: "9. 本ポリシーの変更",
      paragraphs: ["本ポリシーを変更する場合は、施行の7日前までにサービス画面でお知らせします。利用者に不利益となる変更は30日前にお知らせします。"],
    },
  ],
  contactHeading: "運営情報",
  contactLines: ["運営: BIZAITO（ビザイト）", `お問い合わせ: ${CONTACT_EMAIL}`],
};

const termsKo: LegalDoc = {
  title: "이용약관",
  metaDescription:
    "FIX WORLD™ 이용 조건과 안전 주의사항, 운영사와 이용자의 권리와 의무, 책임의 한계와 분쟁 해결 기준을 정리한 이용약관입니다.",
  updated: UPDATED,
  intro:
    "이 약관은 비자이토(BIZAITO)가 운영하는 FIX WORLD™의 이용 조건과 운영사·이용자의 권리와 의무를 정합니다. 서비스는 무료이며 회원가입이 없습니다.",
  labels: { privacy: "개인정보처리방침", terms: "이용약관", home: "홈으로", effective: "시행일", contents: "목차", contact: "문의" },
  sections: [
    {
      heading: "1. 서비스의 내용",
      paragraphs: [
        "FIX WORLD™는 생활·IT·산업 기기의 고장 증상에 대해 점검 순서, 안전 주의사항, 수리 방향을 안내하는 무료 정보 서비스입니다.",
        "안내는 공개 자료와 자체 정리 기준을 바탕으로 한 참고 정보이며, 제조사 매뉴얼이나 공인 수리 기사의 판단을 대신하지 않습니다.",
      ],
    },
    {
      heading: "2. 안전과 책임의 한계",
      paragraphs: [
        "감전, 화재, 가스 누출, 고압·회전부 등 위험이 있는 작업은 스스로 하지 말고 자격을 갖춘 전문가나 제조사 서비스센터에 맡겨야 합니다.",
        "운영사는 안내를 정확하게 제공하기 위해 노력하지만, 안내를 따르며 발생한 기기 손상·신체 상해·비용에 대해 법령이 허용하는 범위에서 책임을 지지 않습니다. 고의 또는 중대한 과실이 있는 경우와 법령상 제한할 수 없는 이용자의 권리는 이 조항으로 배제하지 않습니다.",
      ],
    },
    {
      heading: "3. 이용자의 의무",
      paragraphs: [
        "이용자는 불법적인 목적이나 타인의 권리를 침해하는 목적으로 서비스를 이용해서는 안 되며, 자동화 수단으로 과도한 요청을 보내 운영을 방해해서는 안 됩니다.",
      ],
    },
    {
      heading: "4. 지식재산권",
      paragraphs: [
        "서비스의 이름·로고·화면 구성과 운영사가 작성한 안내 콘텐츠는 운영사의 자산입니다. 출처를 표시한 인용과 개인적 이용을 제외하고 복제·배포·재판매할 수 없습니다.",
      ],
    },
    {
      heading: "5. 광고와 외부 링크",
      paragraphs: [
        "서비스에는 광고가 게재되며 제휴 링크가 포함될 수 있습니다. 외부 사이트의 내용과 정책은 해당 사업자가 책임지며, 운영사는 이를 보증하지 않습니다.",
      ],
    },
    {
      heading: "6. 서비스의 변경·중단",
      paragraphs: [
        "운영사는 기능 개선, 유지보수, 법령이나 정책의 변경에 따라 서비스를 바꾸거나 중단할 수 있습니다. 중요한 변경은 서비스 화면에 미리 알립니다.",
      ],
    },
    {
      heading: "7. 준거법과 분쟁",
      paragraphs: [
        "이 약관은 대한민국 법률에 따릅니다. 분쟁이 생기면 운영사와 이용자는 성실히 협의하고, 협의가 어려우면 관할 법원은 민사소송법이 정한 법원으로 합니다.",
      ],
    },
    {
      heading: "8. 문의",
      paragraphs: ["서비스 이용에 관한 문의는 아래 창구로 받습니다. 접수된 문의는 운영사가 직접 확인하고 답변합니다."],
    },
  ],
  contactHeading: "운영 정보",
  contactLines: ["운영: 비자이토(BIZAITO)", `문의: ${CONTACT_EMAIL}`],
};

const termsEn: LegalDoc = {
  title: "Terms of Service",
  metaDescription:
    "The terms for using FIX WORLD™: safety warnings, the rights and duties of the operator and the user, the limits of liability and how disputes are handled.",
  updated: UPDATED,
  intro:
    "These terms govern your use of FIX WORLD™, operated by BIZAITO, and set out the rights and obligations of the operator and the user. The service is free and needs no account.",
  labels: { privacy: "Privacy Policy", terms: "Terms of Service", home: "Home", effective: "Effective", contents: "Contents", contact: "Contact" },
  sections: [
    {
      heading: "1. What the service is",
      paragraphs: [
        "FIX WORLD™ is a free information service that provides diagnostic checklists, safety notes and repair guidance for faults in household, IT and industrial equipment.",
        "Guidance is reference information compiled from public sources and our own review criteria. It does not replace the manufacturer's manual or a qualified technician's judgement.",
      ],
    },
    {
      heading: "2. Safety and limitation of liability",
      paragraphs: [
        "Do not attempt work involving electric shock, fire, gas leaks, high voltage or moving machinery. Use a qualified technician or the manufacturer's service centre.",
        "We work to keep guidance accurate, but to the extent the law allows we are not liable for equipment damage, injury or cost arising from following it. Nothing here excludes liability for intent or gross negligence, or rights that the law does not allow to be excluded.",
      ],
    },
    {
      heading: "3. Your obligations",
      paragraphs: [
        "Do not use the service for unlawful purposes or to infringe the rights of others, and do not send excessive automated requests that interfere with the service.",
      ],
    },
    {
      heading: "4. Intellectual property",
      paragraphs: [
        "The name, logo, layout and guidance we write belong to the operator. Except for attributed quotation and personal use, they may not be copied, distributed or resold.",
      ],
    },
    {
      heading: "5. Advertising and external links",
      paragraphs: [
        "The service displays advertising and may include affiliate links. External sites and their policies are the responsibility of their operators and are not endorsed by us.",
      ],
    },
    {
      heading: "6. Changes and availability",
      paragraphs: [
        "We may change or suspend the service for improvements, maintenance or legal reasons. Material changes are announced on the service in advance.",
      ],
    },
    {
      heading: "7. Governing law and disputes",
      paragraphs: [
        "These terms are governed by the laws of the Republic of Korea. The parties will first try to resolve any dispute in good faith; otherwise the competent court is the one set by the Civil Procedure Act.",
      ],
    },
    {
      heading: "8. Contact",
      paragraphs: ["Questions about using the service go to the contact below. The operator reviews and answers every inquiry directly."],
    },
  ],
  contactHeading: "Operator",
  contactLines: ["Operated by BIZAITO", `Contact: ${CONTACT_EMAIL}`],
};

const termsJa: LegalDoc = {
  title: "利用規約",
  metaDescription:
    "FIX WORLD™の利用条件、安全上の注意、運営者と利用者の権利と義務、責任の範囲、紛争の解決方法をまとめた利用規約です。",
  updated: UPDATED,
  intro:
    "本規約は、BIZAITO（ビザイト）が運営する FIX WORLD™ の利用条件と、運営者・利用者の権利と義務を定めるものです。サービスは無料で、会員登録は必要ありません。",
  labels: { privacy: "プライバシーポリシー", terms: "利用規約", home: "ホームへ", effective: "施行日", contents: "目次", contact: "お問い合わせ" },
  sections: [
    {
      heading: "1. サービスの内容",
      paragraphs: [
        "FIX WORLD™ は、生活・IT・産業機器の不具合の症状について、点検の順序、安全上の注意、修理の方向性を案内する無料の情報サービスです。",
        "案内は公開資料と独自の整理基準に基づく参考情報であり、メーカーのマニュアルや有資格の修理技術者の判断に代わるものではありません。",
      ],
    },
    {
      heading: "2. 安全と責任の範囲",
      paragraphs: [
        "感電、火災、ガス漏れ、高電圧・回転部など危険を伴う作業は自分で行わず、有資格の専門家またはメーカーのサービスセンターに依頼してください。",
        "運営者は案内を正確に提供するよう努めますが、案内に従ったことで生じた機器の破損・身体の傷害・費用について、法令が認める範囲で責任を負いません。故意または重大な過失がある場合、および法令上制限できない利用者の権利は、本条によって排除されません。",
      ],
    },
    {
      heading: "3. 利用者の義務",
      paragraphs: [
        "利用者は、違法な目的や第三者の権利を侵害する目的で本サービスを利用してはならず、自動化された手段で過度なリクエストを送り運営を妨げてはなりません。",
      ],
    },
    {
      heading: "4. 知的財産権",
      paragraphs: [
        "サービスの名称・ロゴ・画面構成、および運営者が作成した案内コンテンツは運営者の資産です。出典を明示した引用と個人的利用を除き、複製・配布・再販売はできません。",
      ],
    },
    {
      heading: "5. 広告と外部リンク",
      paragraphs: [
        "本サービスには広告が掲載され、アフィリエイトリンクが含まれることがあります。外部サイトの内容とポリシーは各事業者の責任であり、運営者はこれを保証しません。",
      ],
    },
    {
      heading: "6. サービスの変更・停止",
      paragraphs: [
        "運営者は、機能改善、保守、法令やポリシーの変更に応じてサービスを変更または停止することがあります。重要な変更はサービス画面で事前にお知らせします。",
      ],
    },
    {
      heading: "7. 準拠法と紛争",
      paragraphs: [
        "本規約は大韓民国の法律に準拠します。紛争が生じた場合は運営者と利用者が誠実に協議し、協議が整わない場合は民事訴訟法が定める管轄裁判所を第一審の専属的合意管轄裁判所とします。",
      ],
    },
    {
      heading: "8. お問い合わせ",
      paragraphs: ["サービスの利用に関するお問い合わせは下記の窓口で受け付けます。届いたお問い合わせは運営者が直接確認して回答します。"],
    },
  ],
  contactHeading: "運営情報",
  contactLines: ["運営: BIZAITO（ビザイト）", `お問い合わせ: ${CONTACT_EMAIL}`],
};

export const legalDocs: Record<LegalKind, Record<LegalLanguage, LegalDoc>> = {
  privacy: { ko: privacyKo, en: privacyEn, ja: privacyJa },
  terms: { ko: termsKo, en: termsEn, ja: termsJa },
};

/** 로케일별 문서 언어: 한국어·영어·일본어는 각 언어 정본, 그 밖의 로케일은 영어 정본을 본다. */
export function legalLanguageFor(locale: string): LegalLanguage {
  if (locale === "ko") return "ko";
  if (locale === "ja") return "ja";
  return "en";
}

export function legalDocFor(kind: LegalKind, locale: string): LegalDoc {
  return legalDocs[kind][legalLanguageFor(locale)];
}

export const legalPaths = { privacy: "privacy", terms: "terms" } as const;
