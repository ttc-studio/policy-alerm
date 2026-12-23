import Link from "next/link";
import { formatDate } from "@/lib/format";
import { guideUrl, type Guide } from "@/lib/guides";

export function GuideList({
  items,
  heading: Heading = "h2",
}: {
  items: Guide[];
  heading?: "h2" | "h3";
}) {
  return (
    <ul className="border-t border-rule">
      {items.map((g) => (
        <li key={g.slug} className="border-b border-rule">
          <Link href={guideUrl(g.slug)} className="group block py-5">
            <Heading className="break-keep text-lg font-bold leading-snug text-ink group-hover:text-seal">
              {g.title}
            </Heading>
            <p className="mt-1.5 max-w-prose break-keep leading-relaxed text-muted">
              {g.description}
            </p>
            <p className="mt-2 text-sm text-faint">
              {g.topic} · {formatDate(g.updated)} 확인
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
