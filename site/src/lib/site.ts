import { getCollection, type CollectionEntry } from 'astro:content';
import site from '../data/site.json';
import categoryData from '../data/categories.json';

export type Unit = CollectionEntry<'inventory'>;
export type Category = (typeof categoryData.categories)[number];

export { site };
export const categories: Category[] = categoryData.categories;

/** "(954) 232-1383" -> "tel:+19542321383" */
export function telHref(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  return `tel:+${digits.length === 10 ? '1' + digits : digits}`;
}

export function categoryName(id?: string): string | undefined {
  return categories.find((c) => c.id === id)?.name;
}

const statusOrder = { Available: 0, Pending: 1, Sold: 2 } as const;

/** Every non-draft unit, newest and available first. Sold units are included (they keep their pages). */
export async function getUnits(): Promise<Unit[]> {
  const units = await getCollection('inventory', ({ data }) => !data.draft);
  return units.sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      statusOrder[a.data.status] - statusOrder[b.data.status] ||
      (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0) ||
      a.data.title.localeCompare(b.data.title),
  );
}

/** Units a buyer can still ask for. */
export async function getListedUnits(): Promise<Unit[]> {
  return (await getUnits()).filter((u) => u.data.status !== 'Sold');
}
