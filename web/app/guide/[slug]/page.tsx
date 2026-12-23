import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES, getGuide, guideUrl } from "@/lib/guides";
import { formatDate } from "@/lib/format";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { GuideBlockView, RichText } from "@/components/GuideBody";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return { title: "글을 찾을 수 없습니다" };
  const url = `${SITE_URL}${guideUrl(g.slug)}`;
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: g.title,
      description: g.description,
      url,
      siteName: SITE_NAME,
      locale: "ko_KR",
      publishedTime: g.published,
      modifiedTime: g.updated,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: SITE_NAME }],
    },
  };
}

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();

  const org = { "@type": "Organization", name: SITE_NAME, url: SITE_URL };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.description,
    inLanguage: "ko-KR",
    isAccessibleForFree: true,
    datePublished: g.published,
    dateModified: g.updated,
    author: org,
    publisher: org,
    citation: g.sources.map((s) => s.url),
    mainEntityOfPage: `${SITE_URL}${guideUrl(g.slug)}`,
  };

  return (
    <article className="mx-auto max-w-2xl text-[1.05rem] leading-[1.8] text-ink-soft">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header>
        <p className="text-sm text-faint">
          <Link href="/guide/" className="font-bold text-seal hover:underline">
            생활 가이드
          </Link>{" "}
          · {g.topic} · <time dateTime={g.updated}>{formatDate(g.updated)}</time> 확인
        </p>
        <h1 className="mt-3 break-keep text-[1.7rem] font-extrabold leading-[1.35] tracking-tight text-ink sm:text-[2.1rem]">
          {g.title}
        </h1>
        {g.notice && (
          <p className="mt-4 break-keep text-base leading-relaxed text-muted">{g.notice}</p>
        )}
      </header>

      <section aria-label="세 줄 요약" className="mt-7 rounded-[0.875rem] bg-seal-soft px-5 py-5 sm:px-6">
        <ul className="flex list-disc flex-col gap-2 pl-4 leading-relaxed marker:text-seal">
          {g.summary.map((s) => (
            <li key={s} className="break-keep pl-1">
              <RichText text={s} />
            </li>
          ))}
        </ul>
      </section>

      {g.sections.map((s) => (
        <section key={s.title} className="mt-11">
          <h2 className="section-title mb-4 break-keep">{s.title}</h2>
          <div className="flex flex-col gap-4">
            {s.blocks.map((b, i) => (
              <GuideBlockView key={i} block={b} />
            ))}
          </div>
        </section>
      ))}

      {g.faq.length > 0 && (
        <section className="mt-11">
          <h2 className="section-title mb-4">자주 묻는 질문</h2>
          <dl className="flex flex-col gap-5">
            {g.faq.map((f) => (
              <div key={f.question}>
                <dt className="break-keep font-bold text-ink">{f.question}</dt>
                <dd className="mt-1 break-keep">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {g.contact && (
        <p className="mt-9 break-keep">
          <strong className="font-bold text-ink">문의:</strong> {g.contact}
        </p>
      )}

      <footer className="mt-11 border-t border-rule pt-6 text-[0.92rem] leading-relaxed text-muted">
        <h2 className="mb-2 font-bold text-ink">확인한 자료</h2>
        <ul className="flex flex-col gap-1.5">
          {g.sources.map((s) => (
            <li key={s.url} className="break-keep">
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-seal hover:underline"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-5 break-keep">
          공개된 정부·지자체 자료를 바탕으로 {SITE_NAME}가 정리한 글로, 법적 효력이 없습니다.
          신청하기 전에 공식 공고에서 자격과 기한을 꼭 확인하세요. 틀린 내용은{" "}
          <Link href="/contact" className="text-seal hover:underline">
            문의
          </Link>
          로 알려주시면 바로잡겠습니다.
        </p>
      </footer>
    </article>
  );
}
