import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PLPScreen } from "@/screens/plp-screen";
import { getCategories, getProductsByCategory } from "@/lib/products";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ cat: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { cat } = await params;
  const category = (await getCategories()).find((c) => c.id === cat);
  return { title: `${category?.name ?? "Catalog"} | House of Gaming` };
}

export default async function CatalogPage({ params }: Props) {
  const { cat } = await params;
  const [categories, products] = await Promise.all([getCategories(), getProductsByCategory(cat)]);
  const category = categories.find((c) => c.id === cat);
  if (!category) notFound();

  return <PLPScreen key={cat} category={category} categories={categories} products={products} />;
}
