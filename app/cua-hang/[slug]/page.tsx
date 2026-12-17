import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/lib/data";
import { formatVND } from "@/lib/utils";
import { ProductDetailClient } from "@/components/shop/ProductDetailClient";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) {
    return { title: "Không tìm thấy sản phẩm" };
  }

  return {
    title: `${product.name} (${formatVND(product.price)})`,
    description: product.desc,
    openGraph: {
      title: `${product.name} — MỘC HOA Thủ Đức`,
      description: product.desc,
      images: [{ url: product.img, alt: product.name }],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const sameOccasion = PRODUCTS.filter(
    (p) => p.id !== product.id && p.occasion === product.occasion
  );
  const fallback = PRODUCTS.filter(
    (p) => p.id !== product.id && p.occasion !== product.occasion
  );
  const related = [...sameOccasion, ...fallback].slice(0, 3);

  return <ProductDetailClient product={product} related={related} />;
}
