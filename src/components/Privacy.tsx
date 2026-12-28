import styled from "styled-components";

import { company } from "../kit/company";
import { useConsent } from "../kit/consent";
import { usePrefs } from "../store";


type Section = { title: string; body: (string | string[])[] };

const archive: Record<"ko" | "en", { title: string; lead: string; effective: string; settings: string; sections: Section[] }> = {
  ko: {
    title: "개인정보처리방침",
    lead: "아홀로틀(Axolotl)이 axolotl.zip에서 어떤 정보를 왜 받고, 얼마나 두고, 어디로 보내는지 적었어요. Presto 앱은 아무 정보도 보내지 않아요.",
    effective: "시행일 2026년 12월 14일",
    settings: "분석 설정 바꾸기",
    sections: [
      {
        title: "1. 받는 정보",
        body: [
          "누구에게나(동의와 관계없이) 받는 것: 본 페이지 주소, 들어온 곳(리퍼러와 링크의 utm 태그), 브라우저·운영체제·기기 종류, 화면 크기, 페이지를 어디까지 내려 봤는지, 다운로드·GitHub 링크를 누른 일, 소개 영상을 소리 켜고 재생한 일. 쿠키나 브라우저 저장소를 쓰지 않고, 개인을 알아볼 수 없는 숫자로만 세요.",
          "「분석 허용」을 고른 분에게서 더 받는 것: 누른 버튼·링크와 화면 속 위치(히트맵), IP 주소로 짐작한 대략적인 지역(나라·도시), 다시 온 방문을 구분하는 무작위 ID(쿠키와 브라우저 저장소에 저장).",
          "방문 분석에는 이름, 이메일, 입력한 글자와 화면 녹화를 포함하지 않아요. IP 주소는 저장하지 않아요.",
          "프로젝트 문의는 방문 분석과 별개예요. 수집·이용과 국외 이전에 각각 동의하고 문의를 보내면 이름 또는 회사명, 답장 받을 이메일, 프로젝트 종류와 개요, 희망 일정, 입력한 경우에만 예산과 참고 링크를 받아요. 동의 내역과 제출 시각도 함께 기록해요. 입력하거나 복사만 하면 보내지 않아요.",
        ],
      },
      {
        title: "2. 쓰는 곳",
        body: ["방문 기록은 사이트를 개선하고 다운로드 수를 확인하는 데 써요. 문의 정보는 내용을 검토하고 답장하는 데만 써요. 광고나 다른 회사에 파는 데 쓰지 않아요."],
      },
      {
        title: "3. 보관 기간",
        body: ["방문 기록과 문의 정보는 받은 날부터 1년간 보관해요."],
      },
      {
        title: "4. 국외 이전",
        body: [
          [
            "받는 곳: PostHog, Inc. (미국) · privacy@posthog.com",
            "보내는 때와 방법: 방문 기록은 사이트 이용 시, 문의 정보는 문의 제출 시 암호화된 연결(HTTPS)로 보내요.",
            "보내는 정보와 목적: 1번의 방문 기록은 사이트 분석에 쓰고, 문의 정보는 답변을 위해 보관해요.",
            "보관 기간: 1년",
          ],
          "방문 분석 허용 여부는 문의 전송에 영향을 주지 않아요. 브라우저의 「추적 안 함(Do Not Track)」을 켜면 방문 수도 보내지 않아요.",
          `문의 정보 수집·이용이나 국외 이전을 거부할 수 있어요. 동의하지 않으면 웹 양식으로는 보낼 수 없지만 ${company.email}로 직접 문의할 수 있어요.`,
        ],
      },
      {
        title: "5. 브라우저에 저장하는 것",
        body: [
          [
            "axolotl-prefs: 언어와 밝기 설정",
            "axolotl-consent: 분석 허용·거부 선택",
            "ph_로 시작하는 쿠키·저장소: 분석을 허용한 경우에만",
          ],
        ],
      },
      {
        title: "6. 선택을 바꾸거나 지워 달라고 하기",
        body: [
          "아래 버튼이나 바닥글의 「분석 설정」에서 언제든 바꿀 수 있어요. 허용했던 기록을 지워 달라고 하거나 궁금한 점이 있으면 아래 책임자에게 메일 주세요.",
        ],
      },
      {
        title: "7. 개인정보보호책임자",
        body: [`${company.owner[0]} · ${company.email}`],
      },
    ],
  },
  en: {
    title: "Privacy policy",
    lead: "What Axolotl (아홀로틀) collects on axolotl.zip, why, for how long, and where it goes. The Presto app sends nothing.",
    effective: "Effective December 14, 2026",
    settings: "Change analytics settings",
    sections: [
      {
        title: "1. What we collect",
        body: [
          "From everyone, with or without consent: the page you view, where you came from (referrer and the link's utm tags), browser, OS and device type, screen size, how far down the page you scroll, clicks on download and GitHub links, and playing the intro film with sound. No cookies or browser storage. These are counts that can't identify you.",
          "Also, only if you choose “Allow”: which buttons and links you click and where they are on screen (heatmaps), your rough location (country and city, guessed from your IP address), and a random ID that tells repeat visits apart, kept in a cookie and browser storage.",
          "Analytics excludes your name, email, typed text and screen recordings. We don't store IP addresses.",
          "Only when you agree separately to collection and transfer and send an inquiry, we receive your name or company, email, project types, overview, timeline and any budget or links you provide. We record your consent and the submission time. Typing or copying sends nothing.",
        ],
      },
      {
        title: "2. Why",
        body: ["We use analytics to improve the site and count downloads. We use inquiry details only to review and answer your request. We don't use it for ads or sell it."],
      },
      {
        title: "3. How long",
        body: ["We keep analytics and inquiry data for one year from receipt."],
      },
      {
        title: "4. Transfer outside Korea",
        body: [
          [
            "Recipient: PostHog, Inc. (United States) · privacy@posthog.com",
            "When and how: analytics as you browse and inquiries when you submit, over HTTPS",
            "Data and purpose: the visit data in section 1 for analytics and the inquiry data for storage so we can respond",
            "Kept for: 1 year",
          ],
          "Your analytics choice does not affect inquiry submission. With your browser's Do Not Track turned on, we don't send visit counts either.",
          `You may decline collection or transfer. If you do, the form cannot send your inquiry. You can email ${company.email} directly.`,
        ],
      },
      {
        title: "5. What we store in your browser",
        body: [
          [
            "axolotl-prefs: language and color mode",
            "axolotl-consent: your analytics choice",
            "Cookies and storage starting with ph_: only if you allow analytics",
          ],
        ],
      },
      {
        title: "6. Changing your choice or asking for deletion",
        body: ["Use the button below or “Analytics settings” in the footer at any time. To have data deleted or to ask anything, email the officer below."],
      },
      {
        title: "7. Privacy officer",
        body: [`${company.owner[1]} · ${company.email}`],
      },
    ],
  },
};

type Language = "ko" | "en";
type Article = { title: string; paragraphs: string[]; table?: string[][] };
const sections: Record<Language, Article[]> = {
  ko: [
    {
      title: "개인정보의 처리 목적 및 항목",
      paragraphs: [
        "아홀로틀은 프로젝트 문의에 답변하고 요청받은 견적을 작성하기 위해 정보주체의 동의를 받아 다음 정보를 처리합니다(「개인정보 보호법」 제15조제1항제1호).",
        "선택 항목을 입력하지 않아도 문의할 수 있습니다. 필수 항목의 수집·이용 또는 국외 이전에 동의하지 않는 경우에는 온라인 접수가 제한되며, 이메일로 문의할 수 있습니다.",
      ],
      table: [
        ["구분", "처리 항목", "보유기간"],
        ["필수 입력", "이름 또는 회사명, 답장 받을 이메일, 프로젝트 종류와 개요, 희망 일정", "접수일로부터 1년"],
        ["선택 입력", "예산 범위, 참고 자료 또는 링크", "접수일로부터 1년"],
        ["접수 기록", "접수 시각, 개인정보 수집·이용 및 국외 이전 동의 내역, 적용한 고지 버전", "접수일로부터 1년"],
      ],
    },
    {
      title: "방문 기록 및 자동 수집 항목",
      paragraphs: [
        "아홀로틀은 홈페이지 이용 현황과 제품별 다운로드 수를 집계하며, 분석을 허용한 경우에 한해 재방문과 화면 내 상호작용을 분석합니다. 방문 분석은 문의 접수와 독립적으로 운영합니다.",
        "문의 양식의 입력 내용은 방문 분석 대상에서 제외합니다. 화면 녹화 기능은 사용하지 않습니다. 방문 분석 기록은 수집일로부터 1년간 보관합니다.",
      ],
      table: [
        ["구분", "처리 항목", "수집 시점"],
        ["기본 통계", "방문 페이지, 유입 경로와 캠페인 식별값, 브라우저·운영체제·기기 유형, 화면 크기, 스크롤 범위, 다운로드·GitHub 링크 클릭, 소개 영상 재생 및 분석 설정 선택 기록", "홈페이지 이용 시. 방문자 식별용 쿠키를 사용하지 않음"],
        ["선택 분석", "재방문 구분용 임의 식별자, 클릭한 요소와 위치, 접속 지역 추정 정보", "분석 허용 후"],
      ],
    },
    {
      title: "처리위탁 및 개인정보의 국외 이전",
      paragraphs: [
        "아홀로틀은 PostHog, Inc.에 홈페이지 이용 통계 처리 및 프로젝트 문의 기록의 보관을 위탁합니다. 문의 정보는 「개인정보 보호법」 제28조의8제1항제1호에 따라 국외 이전에 별도로 동의한 경우에만 전송합니다.",
        "문의 내용은 아홀로틀이 운영하는 페이 관리자 문의함에서도 처리합니다. 문의 양식에 입력하거나 내용을 복사하는 단계에서는 문의 정보를 전송하지 않습니다.",
      ],
      table: [
        ["이전받는 자", "PostHog, Inc. (미국)"],
        ["연락처", "privacy@posthog.com"],
        ["이전 항목과 목적", "제1조의 문의 정보는 접수 내역 보관 및 회신을 위해, 제2조의 방문 기록은 이용 통계 분석을 위해 이전합니다."],
        ["이전 시기와 방법", "문의 제출 시 홈페이지 서버에서, 방문 분석 시 브라우저에서 각각 암호화된 통신(HTTPS)으로 전송합니다."],
        ["보유·이용기간", "문의 접수일 또는 방문 기록 수집일로부터 1년"],
        ["거부 방법과 영향", "문의 양식에서 국외 이전에 동의하지 않으면 웹 접수 대신 이메일을 이용할 수 있습니다. 방문 분석 설정은 제4조에 따라 변경할 수 있습니다."],
      ],
    },
    {
      title: "쿠키 및 브라우저 저장소 관리",
      paragraphs: [
        "언어·화면 설정과 방문 분석 선택은 브라우저 저장소에 각각 axolotl-prefs, axolotl-consent로 저장합니다. 분석을 허용한 경우 PostHog는 재방문을 구분하기 위해 ph_로 시작하는 쿠키 또는 저장소 항목을 사용할 수 있습니다.",
        "아래의 분석 설정에서 선택 분석 동의를 변경할 수 있습니다. 기본 통계 전송까지 중지하려면 브라우저에서 추적 안 함(Do Not Track)을 활성화하십시오. 쿠키와 사이트 데이터를 삭제하면 저장된 설정이 초기화됩니다. 분석을 거부해도 프로젝트 문의는 가능합니다.",
      ],
    },
    {
      title: "제3자 제공 및 안전성 확보조치",
      paragraphs: [
        "아홀로틀은 정보주체의 동의가 있거나 법령에 별도의 근거가 있는 경우에 한하여 개인정보를 제3자에게 제공합니다.",
        "개인정보가 전송되는 구간을 암호화하고 관리자 인증을 거쳐야 문의를 열람할 수 있도록 접근을 제한합니다. 문의 접수 시 방문 분석용 식별자를 문의 기록에 연결하지 않습니다.",
      ],
    },
    {
      title: "개인정보의 파기",
      paragraphs: [
        "보유기간이 끝나거나 처리 목적이 달성되어 불필요해진 개인정보는 파기 대상을 확인한 후 지체 없이 파기합니다. 전자파일은 복구 또는 재생할 수 없는 방법으로 삭제하고, 출력한 문서는 분쇄합니다.",
        "법령상 보존할 의무가 있는 정보는 해당 기간 동안 다른 정보와 분리하여 보관합니다. 문의 이후 별도로 작성한 견적서와 계약·결제 기록의 처리 기준은 아홀로틀 페이 개인정보 처리방침에 따릅니다.",
      ],
    },
    {
      title: "정보주체의 권리와 행사 방법",
      paragraphs: [
        "정보주체는 제8조의 이메일로 개인정보의 열람, 정정·삭제, 처리정지 또는 동의 철회를 요청할 수 있습니다. 아홀로틀은 본인 확인 후 지체 없이 처리하며, 법령에 따라 처리가 제한되는 경우 그 사유를 안내합니다.",
        "법정대리인이나 위임을 받은 대리인도 권리를 행사할 수 있습니다. 이 경우 대리권을 확인할 수 있는 서류를 요청할 수 있습니다.",
      ],
    },
    {
      title: "개인정보 보호책임자 및 피해구제",
      paragraphs: [
        "개인정보 보호책임자 및 열람청구 접수 담당은 아홀로틀 대표 " + company.owner[0] + "입니다. 권리 행사, 불만 처리 및 피해구제 관련 문의는 다음 이메일로 접수합니다.",
        "개인정보침해 신고센터(국번 없이 118)에서 침해 신고 및 상담을, 개인정보분쟁조정위원회(1833-6972)에서 분쟁조정을 신청할 수 있습니다.",
      ],
    },
    {
      title: "개인정보 처리방침의 변경",
      paragraphs: ["이 방침은 2026년 12월 21일부터 시행합니다. 이번 개정에서는 관리자 문의함의 이용과 견적 작성에 관한 사항, 권리 행사 절차를 명시했습니다. 2026년 12월 28일에 문의 이메일을 변경했습니다. 이후 변경 시 시행일과 변경 내용을 이 페이지에 공개합니다."],
    },
  ],
  en: [
    {
      title: "Project inquiries",
      paragraphs: [
        "With your consent under Article 15(1)(1) of Korea’s Personal Information Protection Act, Axolotl processes the following information to answer inquiries and prepare requested quotes.",
        "You may omit optional fields. If you decline collection of required information or its transfer abroad, you can contact us by email instead of using the form.",
      ],
      table: [
        ["Category", "Information processed", "Retention"],
        ["Required", "Name or company, email, project types, overview and timeline", "One year from receipt"],
        ["Optional", "Budget range, reference materials or links", "One year from receipt"],
        ["Submission record", "Submission time, consent to collection and international transfer, and notice version", "One year from receipt"],
      ],
    },
    {
      title: "Website analytics",
      paragraphs: [
        "We measure visits and product downloads. If you opt in, we also analyze repeat visits and interactions. Analytics settings are independent of the inquiry form.",
        "We exclude form contents from visitor analytics and disable session recording. We retain analytics records for one year from collection.",
      ],
      table: [
        ["Category", "Information processed", "When collected"],
        ["Basic statistics", "Pages viewed, referral and campaign details, browser, OS, device type, screen size, scroll depth, download and GitHub clicks, video playback and analytics choices", "During visits, without visitor identification cookies"],
        ["Optional analytics", "A random visitor identifier, clicked elements and positions, approximate region", "After opt-in"],
      ],
    },
    {
      title: "Processing and international transfers",
      paragraphs: [
        "PostHog, Inc. processes website statistics and stores inquiries on our behalf. We transfer inquiries abroad only with separate consent under Article 28-8(1)(1) of Korea’s Personal Information Protection Act.",
        "Axolotl also manages inquiries in the private Axolotl Pay inbox. Typing or copying text does not submit an inquiry.",
      ],
      table: [
        ["Recipient", "PostHog, Inc. (United States)"],
        ["Contact", "privacy@posthog.com"],
        ["Data and purpose", "Inquiry data in Section 1 for storage and replies. Visit data in Section 2 for analytics."],
        ["Timing and method", "Over HTTPS from our server on submission or from your browser during visits for analytics."],
        ["Retention", "One year from receipt or collection"],
        ["How to decline", "Decline transfer and email us instead of submitting the web form. Section 4 explains analytics controls."],
      ],
    },
    {
      title: "Cookies and browser storage",
      paragraphs: [
        "We store language and display preferences in axolotl-prefs and your analytics choice in axolotl-consent. After opt-in, PostHog may use cookies or browser storage beginning with ph_ to distinguish returning visitors.",
        "Change optional analytics settings below. To stop basic statistics as well, enable Do Not Track in a supported browser. Clearing site data resets your preferences. Analytics choices do not affect inquiries.",
      ],
    },
    {
      title: "Disclosure and safeguards",
      paragraphs: [
        "We disclose personal information to third parties only with consent or as authorized by law.",
        "We encrypt data in transit and restrict inbox access to authenticated administrators. Inquiries are not linked to visitor analytics identifiers.",
      ],
    },
    {
      title: "Disposal",
      paragraphs: [
        "When information is no longer required or its retention period ends, we identify records for disposal and promptly erase electronic files beyond recovery or shred paper copies.",
        "Records subject to statutory retention are held separately for the required period. The Axolotl Pay privacy policy covers subsequent quotes, contracts and payments.",
      ],
    },
    {
      title: "Your rights",
      paragraphs: [
        "You can request access, correction, deletion, suspension of processing or withdrawal of consent by email. We respond promptly after verifying your identity and explain any legal limits.",
        "A legal or authorized representative may act on your behalf. We may request evidence of their authority.",
      ],
    },
    {
      title: "Privacy officer and complaints",
      paragraphs: [
        "Axolotl’s representative " + company.owner[1] + " is the privacy officer and handles access requests and complaints at the email address below.",
        "In Korea, you can contact the Privacy Infringement Report Center at 118 or the Personal Information Dispute Mediation Committee at 1833-6972.",
      ],
    },
    {
      title: "Policy revisions",
      paragraphs: ["This policy takes effect on December 21, 2026. This revision explains how we manage inquiries, prepare quotes and handle rights requests. On December 28, 2026, we changed our contact email address. We publish subsequent changes and effective dates here."],
    },
  ],
};

export function Privacy() {
  const lang = usePrefs((s) => s.lang);
  const reopen = useConsent((s) => s.reopen);
  const ko = lang === "ko";
  const list = sections[lang];
  const prior = archive[lang];
  const number = (i: number) => ko ? "제" + (i + 1) + "조" : "§ " + (i + 1);
  return (
    <Page>
      <h1>{ko ? "개인정보 처리방침" : "Privacy Policy"}</h1>
      <p className="date">{ko ? "아홀로틀 홈페이지　·　시행일 2026년 12월 21일" : "Axolotl website · Effective December 21, 2026"}</p>
      <p className="lead">{ko
        ? "아홀로틀(Axolotl)은 「개인정보 보호법」 제30조에 따라 홈페이지(axolotl.zip)에서의 개인정보 처리 기준과 정보주체의 권리 행사 절차를 다음과 같이 공개합니다."
        : "This policy describes how Axolotl processes personal information on axolotl.zip and how to exercise your rights under Korea’s Personal Information Protection Act."}</p>
      <nav aria-label={ko ? "조항 바로가기" : "Contents"}>
        {list.map((s, i) => <a key={s.title} href={"#article-" + (i + 1)}><span>{number(i)}</span>{s.title}</a>)}
      </nav>
      {list.map((s, i) => (
        <section id={"article-" + (i + 1)} key={s.title}>
          <h2>{number(i)}　{s.title}</h2>
          <p>{s.paragraphs[0]}</p>
          {s.table && <PolicyTable rows={s.table} />}
          {i === 7 && <p><a href={"mailto:" + company.email}>{company.email}</a></p>}
          {s.paragraphs.slice(1).map(text => <p key={text}>{text}</p>)}
          {i === 3 && <button type="button" className="settings" onClick={reopen}>
            {ko ? "분석 설정 변경" : "Manage analytics"}
          </button>}
          {i === 5 && <a href="https://pay.axolotl.zip/privacy">{ko ? "아홀로틀 페이 개인정보 처리방침" : "Axolotl Pay privacy policy (Korean)"}</a>}
          {i === 8 && <details>
            <summary>{ko ? "이전 방침 보기 · 2026년 12월 14일" : "Previous policy · December 14, 2026"}</summary>
            <p>{prior.lead}</p>
            {prior.sections.map((item) => <div key={item.title}>
              <h3>{item.title}</h3>
              {item.body.flat().map(text => <p key={text}>{text}</p>)}
            </div>)}
          </details>}
        </section>
      ))}
    </Page>
  );
}

function PolicyTable({ rows }: { rows: string[][] }) {
  const headings = rows[0].length > 2 ? rows[0] : null;
  return <table>
    {headings && <thead><tr>{headings.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>}
    <tbody>{rows.slice(headings ? 1 : 0).map(([label, ...data]) =>
      <tr key={label}><th scope="row">{label}</th>
        {data.map((v, i) => <td key={i} data-title={headings?.[i + 1]}>{v}</td>)}
      </tr>)}</tbody>
  </table>;
}

const Page = styled.main`
  width: calc(100% - 2 * max(40px, env(safe-area-inset-left), env(safe-area-inset-right)));
  max-width: 850px;
  margin: 0 auto;
  padding: 72px 0 48px;
  h1 {
    margin: 0;
    font: 650 clamp(32px, 5vw, 48px) / 1.15 ${(p) => p.theme.display};
    letter-spacing: -0.03em;
  }
  .lead {
    margin: 20px 0 0;
    color: ${(p) => p.theme.ink2};
    font-size: 20px;
    line-height: 1.6;
  }
  .date {
    margin: 14px 0 0;
    color: ${(p) => p.theme.ink};
    font-size: 14px;
  }
  section {
    margin-top: 44px;
    padding-top: 28px;
    border-top: 1px solid ${(p) => p.theme.line};
  }
  h2 {
    margin: 0 0 12px;
    font-size: 20px;
    font-weight: 650;
    letter-spacing: -0.01em;
  }
  section p,
  li {
    color: ${(p) => p.theme.ink2};
    font-size: 15.5px;
    line-height: 1.7;
  }
  section p {
    margin: 0 0 10px;
  }
  .settings {
    margin-top: 14px;
    height: 46px;
    padding: 0 20px;
    border: 0;
    border-radius: 999px;
    background: ${(p) => p.theme.pill};
    color: ${(p) => p.theme.pillInk};
    font: 600 15px ${(p) => p.theme.font};
    cursor: pointer;
  }
  @media (max-width: 900px) {
    width: calc(100% - 2 * max(20px, env(safe-area-inset-left), env(safe-area-inset-right)));
    padding-top: 48px;
  }
  overflow-wrap: anywhere;
  nav {
    margin: 32px 0 0; padding: 26px; border-radius: 18px; background: ${p=>p.theme.card};
    display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 24px;
  }
  nav a { display: flex; gap: 12px; font-size: 15px; font-weight: 570; line-height: 1.55; }
  nav span { color: ${p=>p.theme.ink}; white-space: nowrap; }
  section { scroll-margin-top: 90px; }
  section a, nav a:hover { text-decoration: underline; text-underline-offset: 4px; }
  section p, td, th, .lead { color: ${p=>p.theme.ink}; font-size: 16px; line-height: 1.85; }
  table { margin: 20px 0; width: 100%; border-collapse: collapse; table-layout: fixed; }
  th, td { font-size: 15px; line-height: 1.75; padding: 14px; vertical-align: top; text-align: left; border-bottom: 1px solid ${p=>p.theme.line}; }
  th { background: ${p=>p.theme.card}; font-weight: 600; width: 23%; }
  thead th:nth-child(2) { width: 52%; }
  summary { margin-top: 24px; cursor: pointer; font-weight: 600; display: flex; align-items: center; justify-content: space-between; padding: 14px 0; list-style: none; }
  summary::-webkit-details-marker { display: none; }
  summary:after { content: ""; width: 16px; height: 16px; flex: none; background: linear-gradient(currentColor 0 0) center/14px 2px no-repeat,linear-gradient(currentColor 0 0) center/2px 14px no-repeat; }
  details[open] summary:after { background-size: 14px 2px, 0 0; }
  @media(max-width: 740px) {
    nav { grid-template-columns: 1fr; padding: 18px; gap: 12px; }
    table, tbody, tr, td, th { display: block; width: 100%; }
    thead { position: absolute; clip-path: inset(50%); height: 1px; width: 1px; overflow: hidden; }
    td, th { padding: 10px 12px; border: none; }
    td + td { padding-top: 0; }
    td[data-title]::before { content: attr(data-title); display: block; font-size: 14px; font-weight: 620; color: ${p=>p.theme.ink}; }
    tr { margin-bottom: 10px; }
  }
`;
