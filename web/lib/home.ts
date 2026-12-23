// 홈·신청 안내용 편성(빌드 타임). 조회수 같은 이용 지표가 없으므로 "인기"라고 부르지 않고,
// 신청 방법·대상 조건이 있는지와 새로움으로 고른다.
import { getArchivedPolicies, getPolicy } from "./policies";
import { keyFigure } from "./figure";
import { displayTitle } from "./format";
import type { PolicyItem } from "./types";

const DAY = 86400000;

function newestFirst(): PolicyItem[] {
  return getArchivedPolicies().sort((a, b) =>
    b.published_at.localeCompare(a.published_at),
  );
}

/** 최근 7일 발표 중 생활에 바로 쓰이는 정책. 한 분야가 독차지하지 않게 분야당 2건까지. */
export function getFeatured(limit = 5): PolicyItem[] {
  const all = newestFirst();
  if (all.length === 0) return [];
  const since = Date.parse(all[0].published_at) - 7 * DAY;
  const scored = all
    .filter((p) => Date.parse(p.published_at) >= since)
    .map((p) => {
      const d = getPolicy(p.id);
      const score =
        (d?.summary?.how_to_apply ? 3 : 0) +
        (d?.summary?.eligibility?.length ? 2 : 0) +
        (keyFigure(displayTitle(p)) ? 2 : 0) +
        (d?.market?.impact === "높음" ? 2 : 0);
      return { p, score };
    })
    .sort((a, b) => b.score - a.score);
  const perCat = new Map<string, number>();
  const out: PolicyItem[] = [];
  for (const { p } of scored) {
    const n = perCat.get(p.category) ?? 0;
    if (n >= 2) continue;
    perCat.set(p.category, n + 1);
    out.push(p);
    if (out.length === limit) break;
  }
  return out;
}

/**
 * 시행일이 날짜로 확인되고 아직 오지 않은 정책. 가까운 순.
 * 발표 직후 날짜(3일 이내)는 시행일이 아니라 공고일을 적은 경우가 있어 뺀다.
 */
export function getUpcoming(limit = 5): { date: string; p: PolicyItem }[] {
  // 빌드 서버 시간대와 무관하게 한국 날짜로 비교한다.
  const today = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
  return newestFirst()
    .flatMap((p) => {
      const date = getPolicy(p.id)?.summary?.when_effective?.trim() ?? "";
      return /^\d{4}-\d{2}-\d{2}$/.test(date) &&
        date >= today &&
        Date.parse(date) - Date.parse(p.published_at) > 3 * DAY
        ? [{ date, p }]
        : [];
    })
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, limit);
}

/** 신청 방법이 정리된 정책. 최신순. */
export function getApplicable(): PolicyItem[] {
  return newestFirst().filter((p) => getPolicy(p.id)?.summary?.how_to_apply);
}
