// 곧 시행되는 정책 — 시행일이 날짜로 확인된 것만 싣는다.
import Link from "next/link";
import type { PolicyItem } from "@/lib/types";
import { displayTitle } from "@/lib/format";

export function Upcoming({ items }: { items: { date: string; p: PolicyItem }[] }) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="upcoming-title" className="mb-12">
      <h2 id="upcoming-title" className="section-title mb-4">
        곧 시행돼요
      </h2>
      <ol className="divide-y divide-rule border-y border-rule">
        {items.map(({ date, p }) => {
          const [y, m, d] = date.split("-").map(Number);
          return (
            <li key={p.id}>
              <Link
                href={`/policy/${p.id}`}
                className="group flex items-baseline gap-4 py-3.5 sm:gap-6"
              >
                <time
                  dateTime={date}
                  className="w-[5.5rem] shrink-0 text-[1.05rem] font-extrabold tabular-nums text-seal sm:w-32"
                >
                  <span className="mr-1.5 hidden text-sm font-medium text-faint sm:inline">
                    {y}
                  </span>
                  {m}월 {d}일
                </time>
                <span className="min-w-0 flex-1 break-keep font-semibold leading-snug text-ink group-hover:text-seal">
                  {displayTitle(p)}
                </span>
                <span className="hidden shrink-0 text-sm text-faint sm:block">
                  {p.source}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
