// 홈 첫 화면 — 주요 정책 1건을 크게, 나머지는 옆 목록으로.
import Link from "next/link";
import type { PolicyItem } from "@/lib/types";
import { displayPreview, displayTitle, formatDate } from "@/lib/format";
import { keyFigure } from "@/lib/figure";
import { CategoryIcon } from "./icons";
import { CategoryTag } from "./PolicyCard";

export function Featured({ items }: { items: PolicyItem[] }) {
  if (items.length === 0) return null;
  const [lead, ...rest] = items;
  const title = displayTitle(lead);
  const figure = keyFigure(title);

  return (
    <section aria-labelledby="featured-title" className="mb-12">
      <h2 id="featured-title" className="section-title mb-4">
        이번 주 주요 정책
      </h2>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-8">
        <Link
          href={`/policy/${lead.id}`}
          className="group relative flex min-h-[20rem] flex-col overflow-hidden rounded-[0.875rem] bg-seal p-6 text-white transition hover:bg-seal-ink sm:p-8"
        >
          {figure ? (
            <span
              aria-hidden="true"
              className="text-[clamp(3rem,9vw,5.5rem)] font-extrabold leading-none tracking-tighter text-bell"
            >
              {figure}
            </span>
          ) : (
            <CategoryIcon
              cat={lead.subcategory || lead.category}
              className="h-20 w-20 text-bell"
              strokeWidth={1.4}
            />
          )}
          <span className="mt-auto pt-8">
            <h3 className="break-keep text-[1.5rem] font-extrabold leading-[1.35] tracking-tight sm:text-[1.85rem]">
              {title}
            </h3>
            <span className="mt-2 line-clamp-3 max-w-prose break-keep text-base leading-relaxed text-white/90">
              {displayPreview(lead.summary_preview)}
            </span>
            <span className="mt-4 block text-sm text-white/85">
              {lead.subcategory || lead.category} · {lead.source} ·{" "}
              {formatDate(lead.published_at)}
            </span>
          </span>
        </Link>
        <ul className="flex flex-col divide-y divide-rule border-y border-rule">
          {rest.map((p) => (
            <li key={p.id} className="flex flex-1">
              <Link
                href={`/policy/${p.id}`}
                className="group flex w-full flex-col justify-center gap-1.5 py-4"
              >
                <span className="flex items-center gap-2 text-[0.82rem] text-faint">
                  <CategoryTag p={p} />
                  {p.source}
                </span>
                <h3 className="break-keep text-[1.05rem] font-bold leading-[1.45] text-ink group-hover:text-seal">
                  {displayTitle(p)}
                </h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
