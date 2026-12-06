import { HomeScreen } from "@/screens/home-screen";
import { getAllProducts, getCategories } from "@/lib/products";
import { getBannerSlides } from "@/lib/banners";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categories, products, bannerSlides] = await Promise.all([
    getCategories(),
    getAllProducts(),
    getBannerSlides(),
  ]);

  return <HomeScreen categories={categories} products={products} bannerSlides={bannerSlides} />;
}
