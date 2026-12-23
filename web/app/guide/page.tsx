import type { Metadata } from "next";
import { GUIDES } from "@/lib/guides";
import { SITE_URL } from "@/lib/site";
import { GuideList } from "@/components/GuideList";

export const metadata: Metadata = {
  title: "생활 가이드",
  description:
    "청년월세처럼 자주 찾는 정부 지원을 조건, 준비 서류, 신청 순서대로 정리한 안내 글입니다.",
  alternates: { canonical: `${SITE_URL}/guide/` },
};

export default function GuideIndexPage() {
  return (
    <>
      <section className="mb-8">
        <h1 className="text-[1.75rem] font-extrabold leading-tight tracking-tight text-ink md:text-[2.25rem]">
          생활 가이드
        </h1>
        <p className="mt-3 max-w-prose break-keep text-base leading-relaxed text-muted">
          자주 찾는 정부 지원을 하나씩 골라 조건과 준비할 서류를 정리했습니다. 근거로 삼은
          공식 자료는 글마다 끝에 적어 두었습니다.
        </p>
      </section>
      <GuideList items={GUIDES} />
    </>
  );
}
