// 가이드 본문 렌더러 — 문단·목록·표와 **굵게** 만 다룬다.
import type { GuideBlock } from "@/lib/guides";

export function RichText({ text }: { text: string }) {
  return text.split("**").map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-bold text-ink">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export function GuideBlockView({ block }: { block: GuideBlock }) {
  if (block.type === "p") {
    return (
      <p className="break-keep">
        <RichText text={block.text} />
      </p>
    );
  }
  if (block.type === "list") {
    return (
      <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-seal">
        {block.items.map((item) => (
          <li key={item} className="break-keep pl-1">
            <RichText text={item} />
          </li>
        ))}
      </ul>
    );
  }
  return (
    <table className="w-full table-fixed border-collapse text-left text-[0.92rem] leading-normal sm:text-base">
      <thead>
        <tr className="border-b-2 border-ink">
          {block.head.map((h, i) => (
            <th key={i} scope="col" className="py-2.5 pr-3 font-bold text-ink">
              {h || <span className="sr-only">항목</span>}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {block.rows.map((row) => (
          <tr key={row.join("|")} className="border-b border-rule align-top">
            <th scope="row" className="break-keep py-3 pr-3 font-semibold text-muted">
              {row[0]}
            </th>
            {row.slice(1).map((cell, i) => (
              <td
                key={i}
                className={`break-keep py-3 pr-3 ${
                  i === row.length - 2 ? "font-bold text-ink" : ""
                }`}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
