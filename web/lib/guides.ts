// 생활 가이드 — 보도자료 요약과 달리 직접 정리해 쓰는 안내 글.
// 글을 추가할 때는 GUIDES 맨 앞에 항목을 넣는다. 목록·홈·사이트맵에 자동으로 나온다.
// 숫자와 조건은 반드시 공식 자료에서 확인하고 sources 에 남긴다.
// 본문 문자열에서 **굵게** 만 지원한다(components/GuideBody.tsx).

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export interface GuideSection {
  title: string;
  blocks: GuideBlock[];
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  topic: string;
  /** YYYY-MM-DD */
  published: string;
  /** YYYY-MM-DD — 내용을 다시 확인한 날 */
  updated: string;
  /** 아직 확정되지 않은 내용이 있을 때 제목 아래에 보여준다 */
  notice?: string;
  summary: string[];
  sections: GuideSection[];
  faq: { question: string; answer: string }[];
  contact?: string;
  sources: { label: string; url: string }[];
}

export const GUIDES: Guide[] = [
  {
    slug: "youth-rent-support",
    title: "2027년 청년월세 지원, 월급 274만 원까지 신청할 수 있어요",
    description:
      "2027년 청년월세 지원의 소득 기준이 월 274만 원 이하로 넓어집니다. 2026년과 달라지는 점, 받을 수 없는 경우, 미리 준비할 서류를 정리했습니다.",
    topic: "주거",
    published: "2026-12-24",
    updated: "2026-12-24",
    notice:
      "2027년 모집공고는 아직 나오지 않았어요. (계획)이라고 적은 내용은 공고에서 달라질 수 있어요.",
    summary: [
      "부모와 따로 사는 무주택 청년에게 월세를 **월 최대 20만 원, 최장 24개월** 지원해요.",
      "2027년부터 혼자 사는 청년의 소득 기준이 **월 274만 원 이하**로 넓어져요.",
      "지금은 신청 기간이 아니에요. 2026년에는 3월 30일부터 5월 29일까지 받았어요.",
    ],
    sections: [
      {
        title: "내년에 무엇이 달라지나요?",
        blocks: [
          {
            type: "table",
            head: ["", "2026년", "2027년"],
            rows: [
              ["소득 기준 (1인 가구)", "월 154만 원 이하", "월 274만 원 이하"],
              ["근로·사업소득 계산", "70%만 반영", "전액 반영 (계획)"],
              ["나이", "19~34세", "18~34세, 군 복무 기간만큼 최대 37세 (계획)"],
              ["차상위 이하 지원 기간", "24개월", "48개월 (계획)"],
            ],
          },
          {
            type: "p",
            text: "**120만 원이나 오른 것처럼 보이지만, 실제 차이는 더 작아요.** 2026년에는 일해서 번 돈의 70%만 계산해서 월급이 약 220만 원이어도 기준에 들었어요. 2027년에는 월급을 그대로 봅니다. 그래서 월급 기준으로는 **약 220만 원에서 274만 원으로** 넓어지는 셈이에요.",
          },
          { type: "p", text: "예를 들어 혼자 살며 월급이 250만 원이라면 이렇게 달라져요." },
          {
            type: "list",
            items: [
              "**2026년:** 250만 원의 70%인 175만 원으로 계산해 기준을 넘어요.",
              "**2027년:** 250만 원 그대로 계산해 소득 기준을 충족해요.",
            ],
          },
        ],
      },
      {
        title: "소득 말고 또 무엇을 보나요?",
        blocks: [
          {
            type: "p",
            text: "2026년 기준은 아래와 같아요. 2027년 기준은 공고에서 다시 확인하세요.",
          },
          {
            type: "list",
            items: [
              "**본인 가구 재산:** 1억 2,200만 원 이하",
              "**부모를 포함한 가구:** 소득은 기준 중위소득 100% 이하, 재산은 4억 7,000만 원 이하",
              "**전입신고:** 계약한 집 주소로 되어 있어야 함",
            ],
          },
          {
            type: "p",
            text: "**30세 이상이거나 결혼했다면** 부모의 소득과 재산은 보지 않아요. 30세 미만 미혼이어도 소득이 중위소득 50% 이상이고 따로 생계를 꾸린다고 인정되면 마찬가지예요.",
          },
        ],
      },
      {
        title: "이런 경우는 받을 수 없어요",
        blocks: [
          {
            type: "list",
            items: [
              "전세로 살거나 집을 가진 경우 (분양권·입주권 포함)",
              "부모, 형제자매 등 2촌 이내 가족의 집을 빌린 경우 (배우자의 가족도 포함)",
              "공공임대주택에 사는 경우",
              "이미 24개월을 모두 지원받은 경우",
            ],
          },
        ],
      },
      {
        title: "미리 준비할 서류",
        blocks: [
          {
            type: "list",
            items: [
              "임대차계약서 (확정일자 또는 공인중개사 날인)",
              "최근 3개월 월세 이체 내역 (산 지 얼마 안 됐다면 1회 이상)",
              "본인과 부모의 가족관계증명서(상세)",
              "본인 통장 사본",
            ],
          },
          {
            type: "p",
            text: "신청서, 소득재산 신고서, 서약서는 신청할 때 작성해요. 2026년 전주시 공고를 바탕으로 한 목록이라 지역에 따라 조금 다를 수 있어요. **월세를 현금으로 내고 있다면 지금부터 계좌이체로 바꿔 두세요.**",
          },
        ],
      },
      {
        title: "신청은 어떻게 하나요?",
        blocks: [
          {
            type: "p",
            text: "복지로 누리집이나 주소지 행정복지센터에서 해요. 복지로의 '모의계산'으로 대상인지 미리 확인할 수도 있어요.",
          },
        ],
      },
    ],
    faq: [
      {
        question: "조건만 맞으면 모두 받나요?",
        answer:
          "아니요. 2026년에는 전국에서 6만 명을 뽑았고, 신청자가 많으면 소득과 재산이 적은 순으로 정했어요.",
      },
      {
        question: "월세가 15만 원이면 20만 원을 받나요?",
        answer: "아니요. 실제로 내는 월세까지만 지원해요. 보증금과 관리비는 빠져요.",
      },
      {
        question: "주거급여를 받고 있어도 되나요?",
        answer:
          "주거급여의 월세분이 20만 원보다 적으면 그 차액을 받을 수 있어요. 10만 원을 받고 있다면 최대 10만 원이 추가돼요.",
      },
    ],
    contact: "국토교통부 콜센터 1599-0001",
    sources: [
      {
        label: "2027년 국토교통부 예산 확정 (정책브리핑, 2026.12.3)",
        url: "https://www.korea.kr/news/policyNewsView.do?newsId=148977128",
      },
      {
        label: "2027년 청년월세 지원 확대 예산안 (정책브리핑, 2026.9.16)",
        url: "https://www.korea.kr/news/policyNewsView.do?newsId=148971987",
      },
      {
        label: "주거안정플랜 (정책브리핑, 2026.9.21)",
        url: "https://www.korea.kr/news/policyNewsView.do?newsId=148972316",
      },
      {
        label: "2026년 청년월세 신청 접수 (정책브리핑)",
        url: "https://www.korea.kr/news/policyNewsView.do?newsId=148961039",
      },
      {
        label: "2026년 청년월세 지원 신청 안내 (복지로)",
        url: "https://www.bokjiro.go.kr/ssis-tbu/cms/pc/customer/notice/1309500_1141.html",
      },
      {
        label: "2026년 청년월세 모집공고 (전주시, PDF)",
        url: "https://jeonju.go.kr/youth2/download/announcement.pdf",
      },
      {
        label: "2026년 청년월세 자주 묻는 질문 (전주시, PDF)",
        url: "https://jeonju.go.kr/youth2/download/faq.pdf",
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function guideUrl(slug: string): string {
  return `/guide/${slug}/`;
}
