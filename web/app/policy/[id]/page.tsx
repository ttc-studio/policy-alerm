import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getPolicy, getPolicyIds, getRelatedPolicies } from "@/lib/policies";
import { fileMeta } from "@/lib/categoryMeta";
import { DownloadIcon, ExternalLinkIcon } from "@/components/icons";
import { displayTitle, formatDate } from "@/lib/format";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { BookmarkButton } from "@/components/BookmarkButton";
import { ShareButton } from "@/components/ShareButton";
import { CommentSection } from "@/components/CommentSection";
import { RelatedPolicies } from "@/components/RelatedPolicies";
import { AppInstallCta } from "@/components/AppInstallCta";
import { CategoryTag } from "@/components/PolicyCard";
import { Seal } from "@/components/Seal";
import { MarketImpact } from "@/components/MarketImpact";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPolicyIds().map((id) => ({ id }));
}

type Props = { params: Promise<{ id: string }> };

/** 용어 풀이 노출 상한. 파이프라인 summarizer.MAX_GLOSSARY 와 같은 값. */
const MAX_GLOSSARY = 5;

/**
 * "언제부터인가요" 값이 실제 시점인지 판별한다.
 * 요약 모델이 "관련 대책들은 곧 발표될 예정입니다" 처럼 시점이 아닌 서술을 넣는 경우가
 * 있어(발행분의 13.9%), 숫자가 하나도 없으면 시점 정보로 보지 않는다.
 */
function hasDate(v?: string | null): boolean {
  return !!v && /\d/.test(v);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = getPolicy(decodeURIComponent(id));
  if (!p) return { title: "정책을 찾을 수 없습니다" };
  const desc = p.summary?.what_changed || p.title;
  const title = displayTitle({ title: p.title, easy_title: p.summary?.easy_title });
  const url = `${SITE_URL}/policy/${encodeURIComponent(p.id)}/`;
  return {
    title,
    description: desc.slice(0, 160),
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description: desc.slice(0, 160),
      url,
      siteName: SITE_NAME,
      locale: "ko_KR",
      publishedTime: p.published_at,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: { card: "summary_large_image", images: ["/og.png"] },
  };
}

export default async function PolicyPage({ params }: Props) {
  const { id } = await params;
  const p = getPolicy(decodeURIComponent(id));
  if (!p) notFound();

  const title = displayTitle({ title: p.title, easy_title: p.summary?.easy_title });
  const file = fileMeta(p.file_type);
  const related = getRelatedPolicies(p.id, p.category, p.source);
  // 기존 발행분에는 용어가 최대 43개까지 들어 있어 화면에서도 상한을 건다.
  const glossary = (p.summary?.glossary ?? []).slice(0, MAX_GLOSSARY);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: title,
    alternativeHeadline: p.title,
    inLanguage: "ko-KR",
    isAccessibleForFree: true,
    // 요약은 이 사이트가 만든다. 정부 기관을 발행자로 적으면 사칭으로 읽힌다.
    isBasedOn: p.source_url,
    datePublished: p.published_at,
    articleSection: p.category,
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    description: p.summary?.what_changed || p.title,
    mainEntityOfPage: `${SITE_URL}/policy/${encodeURIComponent(p.id)}/`,
  };
  const faq = p.summary?.faq ?? [];
  const faqLd =
    faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null;

  return (
    <div className="mx-auto max-w-2xl lg:grid lg:max-w-none lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-12">
    <article className="min-w-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}

      {/* 헤더 카드: 분류·발행일 + 제목 + 부처 + 액션 */}
      <header className="card p-5 sm:p-7">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <Link href={`/category/${encodeURIComponent(p.subcategory || p.category)}`}>
            <CategoryTag p={p} />
          </Link>
          <time className="text-xs font-medium text-faint">
            발행 {formatDate(p.published_at)}
          </time>
        </div>

        <h1 className="break-keep text-[1.45rem] font-extrabold leading-[1.4] tracking-tight text-ink sm:text-[1.7rem]">
          {title}
        </h1>
        {title !== p.title && (
          <p className="mt-2 break-keep text-[0.92rem] leading-relaxed text-faint">
            보도자료 제목: {p.title}
          </p>
        )}

        {p.source ? (
          <Link
            href={`/source/${encodeURIComponent(p.source)}`}
            aria-label={`${p.source} 정책 모아보기`}
            className="mt-3 inline-block"
          >
            <Seal source={p.source} size="lg" />
          </Link>
        ) : null}

        <div className="mt-5 flex flex-wrap gap-2">
          <BookmarkButton policyId={p.id} />
          <ShareButton
            policyId={p.id}
            title={p.title}
            source={p.source}
            publishedAt={p.published_at}
            whatChanged={p.summary?.what_changed}
            whenEffective={p.summary?.when_effective}
          />
          <a
            href={p.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-paper px-4 py-2 text-sm font-semibold text-ink-soft transition hover:bg-rule"
          >
            <ExternalLinkIcon className="h-4 w-4" />
            원문 보기
          </a>
          {p.file_url && file && (
            <a
              href={p.file_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-paper px-4 py-2 text-sm font-semibold transition hover:bg-rule"
              style={{ color: file.color }}
            >
              <DownloadIcon className="h-4 w-4" />
              {file.label} 첨부
            </a>
          )}
        </div>
      </header>

      {p.summary?.background && (
        <p className="card mt-3 break-keep bg-seal-soft px-5 py-4 text-base leading-relaxed text-ink-soft shadow-none">
          {p.summary.background}
        </p>
      )}

      {p.summary && (
        <div className="card mt-3 flex flex-col divide-y divide-rule px-5 sm:px-7">
          <Section title="무엇이 달라지나요" body={p.summary.what_changed} />
          <Section title="누가 영향을 받나요" body={p.summary.who_is_affected} />
          {hasDate(p.summary.when_effective) && (
            <Section title="언제부터인가요" body={p.summary.when_effective!} />
          )}
          {p.summary.key_points && p.summary.key_points.length > 0 && (
            <div className="py-5">
              <p className="mb-2.5 text-[1.02rem] font-bold text-ink">핵심 정리</p>
              <ul className="flex flex-col gap-2 text-base leading-relaxed text-ink-soft">
                {p.summary.key_points.map((kp, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="mt-px select-none font-bold text-seal">•</span>
                    <span className="break-keep">{kp}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* 자가 체크 */}
      {p.summary?.eligibility && p.summary.eligibility.length > 0 && (
        <div className="card mt-3 p-5 sm:p-7">
          <p className="mb-3 text-[1.02rem] font-bold text-ink">나에게 해당되나요?</p>
          <ul className="flex flex-col gap-2 text-base leading-relaxed text-ink-soft">
            {p.summary.eligibility.map((e, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="mt-0.5 select-none font-bold text-seal">✓</span>
                <span className="break-keep">{e}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 신청 방법 */}
      {p.summary?.how_to_apply && (
        <div className="card mt-3 p-5 sm:p-7">
          <p className="mb-2 text-[1.02rem] font-bold text-ink">신청 방법·기간</p>
          <p className="whitespace-pre-wrap break-keep text-base leading-[1.75] text-ink-soft">
            {p.summary.how_to_apply}
          </p>
        </div>
      )}

      {/* 용어 풀이 — 요약 분량의 28%를 차지하지만 본문을 읽은 뒤 필요할 때 보는
          보조 정보다. 기본은 접어 두고 필요한 사람만 펼치게 한다(details는 JS 불필요). */}
      {glossary.length > 0 && (
        <details className="card mt-3 p-5 sm:p-7">
          <summary className="cursor-pointer list-none text-[1.02rem] font-bold text-ink">
            용어 풀이 <span className="font-normal text-muted">{glossary.length}개</span>
          </summary>
          <dl className="mt-3 flex flex-col gap-3">
            {glossary.map((g, i) => (
              <div key={i}>
                <dt className="text-[0.95rem] font-bold text-ink">{g.term}</dt>
                <dd className="break-keep text-[0.92rem] leading-relaxed text-muted">
                  {g.definition}
                </dd>
              </div>
            ))}
          </dl>
        </details>
      )}

      {/* 자주 묻는 질문 (FAQPage 구조화데이터와 연동) */}
      {faq.length > 0 && (
        <div className="mt-6">
          <p className="mb-3 text-[1.02rem] font-bold text-ink">자주 묻는 질문</p>
          <div className="flex flex-col gap-2.5">
            {faq.map((f, i) => (
              <details key={i} className="card group px-5 py-4">
                <summary className="cursor-pointer list-none break-keep text-[0.95rem] font-bold text-ink [&::-webkit-details-marker]:hidden">
                  <span className="mr-1.5 text-seal">Q.</span>
                  {f.question}
                </summary>
                <p className="mt-2.5 break-keep border-t border-rule pt-2.5 text-[0.93rem] leading-relaxed text-ink-soft">
                  {f.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      )}

      {p.market && (
        <MarketImpact market={p.market} policyId={p.id} publishedAt={p.published_at} />
      )}

      {/* 출처·면책 고지 — 가공 콘텐츠임을 명시해 신뢰도와 차별성을 더한다. */}
      <p className="mt-4 px-1 text-xs leading-relaxed text-faint">
        이 요약은 {p.source ? `${p.source}의 ` : ""}보도자료를 시민이 이해하기 쉽게
        가공한 것으로 법적 효력이 없습니다. 정확한 신청 자격·기한 등은{" "}
        <a
          href={p.source_url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-seal hover:underline"
        >
          원문
        </a>
        을 확인하세요.
      </p>

      <AppInstallCta category={p.category} />

      <CommentSection policyId={p.id} />
    </article>
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <RelatedPolicies items={related} />
    </aside>
    </div>
  );
}

function Section({ title, body }: { title: string; body: string }) {
  // 요약에 근거가 없어 비어 있는 항목은 제목만 덩그러니 남지 않게 숨긴다.
  if (!body?.trim()) return null;
  return (
    <div className="py-5">
      <p className="mb-2 text-[1.02rem] font-bold text-ink">{title}</p>
      <p className="whitespace-pre-wrap break-keep text-base leading-[1.75] text-ink-soft">
        {body}
      </p>
    </div>
  );
}
