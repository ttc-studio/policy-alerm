import Link from "next/link";
import { getAllPolicies, getAllSources, getArchivedPolicies } from "@/lib/policies";
import { getApplicable, getFeatured, getUpcoming } from "@/lib/home";
import { displayTitle, formatDate } from "@/lib/format";
import { HomeClient } from "@/components/HomeClient";
import { Featured } from "@/components/Featured";
import { Upcoming } from "@/components/Upcoming";
import { GuideList } from "@/components/GuideList";
import { GUIDES } from "@/lib/guides";

export default function HomePage() {
  const policies = getAllPolicies();
  const total = getArchivedPolicies().length;
  const sources = getAllSources().length;
  const featured = getFeatured();
  const shownIds = new Set(featured.map((p) => p.id));
  const apply = getApplicable()
    .filter((p) => !shownIds.has(p.id))
    .slice(0, 4);

  return (
    <>
      <section className="mb-8 md:mb-10">
        <h1 className="break-keep text-[1.75rem] font-extrabold leading-[1.3] tracking-tight text-ink md:text-[2.5rem]">
          내 생활에 닿는 정부 정책,
          <br /> 쉬운 말로 읽어요
        </h1>
        <p className="mt-3 max-w-prose break-keep text-base leading-relaxed text-muted">
          {sources}개 기관의 발표 {total.toLocaleString("ko-KR")}건을 누가 대상인지,
          언제부터인지, 어떻게 신청하는지로 정리했습니다.
        </p>
      </section>

      <Featured items={featured} />
      <Upcoming items={getUpcoming()} />

      <section aria-labelledby="guide-title" className="mb-12">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 id="guide-title" className="section-title">
            생활 가이드
          </h2>
          <Link href="/guide/" className="shrink-0 text-sm font-bold text-seal hover:underline">
            모두 보기
          </Link>
        </div>
        <GuideList items={GUIDES.slice(0, 3)} heading="h3" />
      </section>

      {apply.length > 0 && (
        <section aria-labelledby="apply-title" className="mb-12">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h2 id="apply-title" className="section-title">
              신청 방법이 나온 정책
            </h2>
            <Link href="/apply/" className="shrink-0 text-sm font-bold text-seal hover:underline">
              모두 보기
            </Link>
          </div>
          <ul className="grid gap-x-8 border-t border-rule sm:grid-cols-2">
            {apply.map((p) => (
              <li key={p.id} className="border-b border-rule">
                <Link href={`/policy/${p.id}`} className="group block py-4">
                  <h3 className="break-keep font-bold leading-snug text-ink group-hover:text-seal">
                    {displayTitle(p)}
                  </h3>
                  <p className="mt-1 text-sm text-faint">
                    {p.source} · {formatDate(p.published_at)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <HomeClient initial={policies} />
    </>
  );
}
