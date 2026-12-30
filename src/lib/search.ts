import type { CatalogItem, CategoryFilter } from "@/types/catalog";

export const CATEGORY_FILTERS: CategoryFilter[] = [
  "All",
  "Growth & P&L",
  "Products & Tools",
  "Dashboards",
  "Brand & Strategy",
  "Automation",
];

export function filterCatalogItems(
  items: CatalogItem[],
  query: string,
  category: CategoryFilter
): CatalogItem[] {
  const q = query.trim().toLowerCase();

  return items.filter((item) => {
    const matchesCategory =
      category === "All" || item.categories.includes(category);
    if (!matchesCategory) return false;
    if (!q) return true;

    const haystack = [
      item.title,
      item.organization ?? "",
      item.shortSummary,
      item.hoverImpact,
      item.role,
      item.period,
      ...item.categories,
      ...item.stack,
      ...item.kpis.flatMap((k) => [k.value, k.label]),
    ]
      .join(" ")
      .toLowerCase();

    return q.split(/\s+/).every((term) => haystack.includes(term));
  });
}

export function buildShortlistSummary(
  items: CatalogItem[],
  baseUrl: string
): string {
  const lines = [
    "Yash Desai — Shortlisted Portfolio Items",
    ...items.map(
      (item, i) =>
        `${i + 1}. ${item.title}${item.organization ? ` (${item.organization})` : ""} — ${item.hoverImpact}\n   ${baseUrl}/title/${item.slug}`
    ),
    "",
    "Contact: yashdesaiworkk@gmail.com | linkedin.com/in/yashdesai11",
  ];
  return lines.join("\n");
}
