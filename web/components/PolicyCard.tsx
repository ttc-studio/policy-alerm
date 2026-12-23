// 정책 카드. 제목에 금액·비율·규모가 있으면 그 숫자를 표지로 크게 걸고,
// 없으면 글만 있는 카드가 된다. highlight 에 검색어를 넘기면 일치 부분을 표시한다.
import Link from "next/link";
import type { PolicyItem } from "@/lib/types";
import { displayPreview, displayTitle, formatDate } from "@/lib/format";
import { catTone } from "@/lib/categoryMeta";
import { keyFigure } from "@/lib/figure";
import { CategoryIcon, ChartIcon } from "./icons";
import { CommentCount } from "./CommentCount";

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function Highlighted({ text, needle }: { text: string; needle?: string }) {
  if (!needle) return <>{text}</>;
  const parts = text.split(new RegExp(`(${escapeRegExp(needle)})`, "gi"));
  return (
    <>
      {parts.map((s, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="rounded-[3px] bg-bell/50 px-0.5 text-ink">
            {s}
          </mark>
        ) : (
          s
        ),
      )}
    </>
  );
}

export function CategoryTag({ p }: { p: Pick<PolicyItem, "category" | "subcategory"> }) {
  const key = p.subcategory || p.category;
  const tone = catTone(key);
  return (
    <span
      className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[0.8rem] font-bold"
      style={{ background: tone.soft, color: tone.ink }}
    >
      <CategoryIcon cat={key} className="h-3.5 w-3.5" />
      {key}
    </span>
  );
}

export function PolicyCard({
  p,
  highlight,
}: {
  p: PolicyItem;
  highlight?: string;
}) {
  const title = displayTitle(p);
  const figure = keyFigure(title);
  const tone = catTone(p.subcategory || p.category);

  return (
    <Link
      href={`/policy/${p.id}`}
      className="card card-hover group flex w-full flex-col overflow-hidden"
    >
      {figure && (
        // 숫자는 바로 아래 제목에 그대로 있으므로 화면 낭독기에는 읽히지 않게 한다.
        <span
          aria-hidden="true"
          className="flex h-24 items-end px-5 pb-3 text-[2.1rem] font-extrabold leading-none tracking-tight"
          style={{ background: tone.soft, color: tone.ink }}
        >
          {figure}
        </span>
      )}
      <span className="flex flex-1 flex-col p-5">
        <span className="mb-2.5 flex items-center gap-2">
          <CategoryTag p={p} />
          <CommentCount policyId={p.id} className="ml-auto" />
        </span>
        <h3 className={`mb-1.5 break-keep font-bold text-ink group-hover:text-seal ${
            figure ? "text-[1.08rem] leading-[1.45]" : "text-[1.35rem] leading-[1.4] tracking-tight"
          }`}>
          <Highlighted text={title} needle={highlight} />
        </h3>
        <span className={`mb-4 break-keep text-[0.92rem] leading-[1.6] text-muted ${
            figure ? "line-clamp-2" : "line-clamp-4"
          }`}>
          <Highlighted text={displayPreview(p.summary_preview)} needle={highlight} />
        </span>
        <span className="mt-auto flex flex-wrap items-center gap-x-2 text-[0.82rem] text-faint">
          <span className="font-semibold text-muted">{p.source}</span>
          <time>{formatDate(p.published_at)}</time>
          {p.sectors && p.sectors.length > 0 && (
            <span className="inline-flex items-center gap-1" title="관련 업종">
              <ChartIcon className="h-3.5 w-3.5" />
              {p.sectors.slice(0, 2).join("·")}
              {p.sectors.length > 2 && ` 외 ${p.sectors.length - 2}`}
            </span>
          )}
        </span>
      </span>
    </Link>
  );
}
