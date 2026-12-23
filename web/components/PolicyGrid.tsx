// 정책 카드 격자 + 더 보기. 링크는 처음부터 HTML 에 모두 넣고(검색엔진용) 화면에서만 접는다.
"use client";

import { useState } from "react";
import type { PolicyItem } from "@/lib/types";
import { PolicyCard } from "./PolicyCard";

const STEP = 24;

export function PolicyGrid({ items }: { items: PolicyItem[] }) {
  const [visible, setVisible] = useState(STEP);
  return (
    <>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p, i) => (
          <li key={p.id} className={i < visible ? "flex" : "hidden"}>
            <PolicyCard p={p} />
          </li>
        ))}
      </ul>
      {items.length > visible && (
        <button
          onClick={() => setVisible((v) => v + STEP)}
          className="mx-auto mt-8 block rounded-full border border-rule-strong px-8 py-3 text-[0.95rem] font-bold text-ink transition hover:border-ink"
        >
          더 보기 ({items.length - visible}건 남음)
        </button>
      )}
    </>
  );
}
