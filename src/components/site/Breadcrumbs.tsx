import Link from "next/link";
import { JsonLd, breadcrumbs, type Crumb } from "@/lib/seo";

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[0.9375rem] text-muted">
      <JsonLd data={breadcrumbs(items)} />
      <ol className="flex flex-wrap gap-x-2">
        {items.map((item, index) => (
          <li key={item.href} className="flex gap-2">
            {index === items.length - 1 ? (
              <span aria-current="page" className="text-fg">
                {item.name}
              </span>
            ) : (
              <Link href={item.href} className="underline-offset-4 hover:text-fg hover:underline">
                {item.name}
              </Link>
            )}
            {index < items.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
