// 관련 정책 목록 — 상세 페이지 하단의 내부 링크 섹션.
import Link from "next/link";
import type { PolicyItem } from "@/lib/types";
import { displayTitle, formatDate } from "@/lib/format";

export function RelatedPolicies({ items }: { items: PolicyItem[] }) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="related-title" className="mt-10 lg:mt-0">
      <h2 id="related-title" className="mb-1 text-[1.1rem] font-extrabold text-ink">
        함께 보면 좋은 정책
      </h2>
      <ul className="divide-y divide-rule">
        {items.map((p) => (
          <li key={p.id}>
            <Link href={`/policy/${p.id}`} className="group block break-keep py-3.5">
              <h3 className="text-[0.98rem] font-semibold leading-snug text-ink group-hover:text-seal">
                {displayTitle(p)}
              </h3>
              <p className="mt-1 text-[0.82rem] text-faint">
                {p.source} · {formatDate(p.published_at)}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
