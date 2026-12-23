import type { Metadata } from "next";
import { getApplicable } from "@/lib/home";
import { SITE_URL } from "@/lib/site";
import { PolicyGrid } from "@/components/PolicyGrid";

export const metadata: Metadata = {
  title: "정부 지원 신청 방법 안내",
  description:
    "신청 방법·기간·문의처가 정리된 정부 지원 정책을 모았습니다. 대상 조건을 확인하고 공식 원문으로 바로 이동하세요.",
  alternates: { canonical: `${SITE_URL}/apply/` },
};

export default function ApplyPage() {
  const items = getApplicable();
  return (
    <>
      <section className="mb-8">
        <h1 className="text-[1.75rem] font-extrabold leading-tight tracking-tight text-ink md:text-[2.25rem]">
          신청 안내
        </h1>
        <p className="mt-3 max-w-prose break-keep text-base leading-relaxed text-muted">
          신청 방법이나 문의처가 정리된 정책 {items.length}건입니다. 이미 마감됐거나 아직
          열리지 않은 신청도 있으니, 기간은 각 정책의 공식 원문에서 확인하세요.
        </p>
      </section>
      <PolicyGrid items={items} />
    </>
  );
}
