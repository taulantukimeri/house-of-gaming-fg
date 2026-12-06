import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PDPScreen } from "@/screens/pdp-screen";
import { getProductById, getProductsByCategory } from "@/lib/products";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProductById((await params).id);
  return product
    ? { title: `${product.fullName} | House of Gaming`, description: product.blurb }
    : {};
}

export default async function ProductPage({ params }: Props) {
  const product = await getProductById((await params).id);
  if (!product) notFound();

  const related = (await getProductsByCategory(product.cat))
    .filter((p) => p.id !== product.id)
    .sort((a, b) => Math.abs(a.price - product.price) - Math.abs(b.price - product.price))
    .slice(0, 4);

  return <PDPScreen key={product.id} product={product} related={related} />;
}
