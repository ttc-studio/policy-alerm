// 제목에서 핵심 숫자(금액·비율·규모)를 뽑는다. 사진 대신 카드의 그림 역할을 한다.
// 화면에 보이는 제목에 있는 숫자만 쓴다 — 맥락 없는 숫자가 크게 걸리는 일을 막는다.
const N = String.raw`\d[\d,.]*`;
const PATTERNS = [
  // 4조 6943억 원 · 월 100만원 · 1,200억
  new RegExp(
    `(?:(?:최대|총|연|월) )?${N}\\s?(?:조|억)(?:\\s?${N}\\s?억)?(?:\\s?원)?|(?:(?:최대|총|연|월) )?${N}\\s?(?:천만|백만|만|천)\\s?원`,
  ),
  new RegExp(`(?:최대 )?${N}\\s?%`),
  // 1.34만호 · 285만 가구 · 174곳
  new RegExp(`${N}\\s?(?:만|천)?\\s?(?:호|가구|세대|명|곳)(?![가-힣]*차)`),
];

export function keyFigure(title: string): string | null {
  for (const re of PATTERNS) {
    const m = title.match(re);
    if (m) return m[0].trim();
  }
  return null;
}
