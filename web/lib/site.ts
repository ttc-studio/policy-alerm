// 사이트 전역 상수.
// 도메인을 바꿀 때는 NEXT_PUBLIC_SITE_URL 하나만 바꾼다 — 절차는 web/DOMAIN.md.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://policy-alerm.web.app"
).replace(/\/+$/, "");
export const SITE_HOST = new URL(SITE_URL).host;

// Android 앱·Play 스토어와 같은 이름을 쓴다.
export const SITE_NAME = "정책 알리미";
export const SITE_TAGLINE = "생활에 닿는 정부 정책을 쉽게";
export const SITE_DESC =
  "부동산·청약·복지·고용·창업 정부 발표를 쉬운 말로 요약합니다. 누가 대상인지, 언제부터인지, 어떻게 신청하는지 한눈에 확인하세요.";

// 정부 앱·사이트로 오해받지 않도록 모든 페이지에 붙이는 고지.
// Play '혼동을 야기하는 주장' 정책 대응이기도 하므로 지우지 않는다.
export const DISCLAIMER = `${SITE_NAME}는 개인이 만든 민간 서비스로, 정부 기관을 대표하거나 정부 기관과 제휴하지 않습니다.`;
export const OFFICIAL_SOURCE_URL =
  "https://www.korea.kr/briefing/pressReleaseList.do";

// 정책 상세 JSON CDN (클라이언트 측 북마크 해석 등에 사용).
export const CDN_BASE =
  process.env.NEXT_PUBLIC_CDN_BASE ||
  "https://ttc-studio.github.io/policy-alerm";

// Android 앱 Play 스토어 (앱과 동일: com.policyalarm).
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.policyalarm";
