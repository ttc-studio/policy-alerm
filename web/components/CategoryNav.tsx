// 분야 탭 — 모든 페이지 헤더 바로 아래에 놓인다. 모바일은 가로 스크롤.
"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SUBSCRIBABLE_CATEGORIES } from "@/lib/categoryMeta";

const TABS = [
  { href: "/", label: "전체" },
  { href: "/apply/", label: "신청 안내" },
  { href: "/guide/", label: "가이드" },
  ...SUBSCRIBABLE_CATEGORIES.map((c) => ({
    href: `/category/${encodeURIComponent(c.key)}/`,
    label: c.key,
  })),
];

function normalize(path: string): string {
  let p = path;
  try {
    p = decodeURIComponent(path);
  } catch {
    /* 잘못된 인코딩 — 원문 그대로 비교 */
  }
  return p.replace(/\/+$/, "") || "/";
}

export function CategoryNav() {
  const current = normalize(usePathname() ?? "/");
  const activeRef = useRef<HTMLAnchorElement>(null);

  // 선택된 탭이 화면 밖에 있으면 탭 줄만 옆으로 옮긴다(페이지는 움직이지 않는다).
  useEffect(() => {
    const el = activeRef.current;
    const row = el?.closest("nav");
    if (el && row) row.scrollLeft = el.offsetLeft - row.clientWidth / 2 + el.offsetWidth / 2;
  }, [current]);

  return (
    <div className="border-b border-rule bg-surface">
      <nav
        aria-label="분야"
        className="no-scrollbar relative mx-auto flex max-w-6xl overflow-x-auto px-2 sm:px-4"
      >
        {TABS.map((t) => {
          const href = normalize(t.href);
          const active = href === current || (href === "/guide" && current.startsWith("/guide/"));
          return (
            <Link
              key={t.href}
              ref={active ? activeRef : undefined}
              href={t.href}
              aria-current={active ? "page" : undefined}
              className={`-mb-px shrink-0 border-b-2 px-3 py-3 text-[0.95rem] transition ${
                active
                  ? "border-ink font-bold text-ink"
                  : "border-transparent font-medium text-muted hover:text-ink"
              }`}
            >
              {t.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
