import type { Metadata } from "next";
import { PLPScreen } from "@/screens/plp-screen";
import { getAllProducts, getCategories } from "@/lib/products";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "All products | House of Gaming" };

export default async function AllProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ offers?: string }>;
}) {
  const [{ offers }, categories, products] = await Promise.all([
    searchParams,
    getCategories(),
    getAllProducts(),
  ]);
  return (
    <PLPScreen key={offers ?? "all"} categories={categories} products={products} offersOnly={offers === "1"} />
  );
}
