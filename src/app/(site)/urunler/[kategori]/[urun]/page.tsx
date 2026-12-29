import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import type { Category, Product, ProductSpec } from "@/types";
import QuoteButton from "@/components/QuoteButton";
import { pageMetadata } from "@/lib/seo";
import ProductGallery from "@/components/ProductGallery";
import RelatedProductsCarousel from "@/components/RelatedProductsCarousel";
import ProductTabs from "@/components/ProductTabs";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ kategori: string; urun: string }>;
}): Promise<Metadata> {
  const { kategori, urun } = await params;
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("name, short_description")
    .eq("slug", urun)
    .single();

  if (!data) {
    return pageMetadata({
      title: "Ürün",
      description: "Hektapi endüstriyel test cihazı.",
      path: `/urunler/${kategori}/${urun}`,
    });
  }

  return pageMetadata({
    title: data.name,
    description: data.short_description || `${data.name} — Hektapi endüstriyel test cihazı.`,
    path: `/urunler/${kategori}/${urun}`,
  });
}

export default async function UrunDetayPage({
  params,
}: {
  params: Promise<{ kategori: string; urun: string }>;
}) {
  const { kategori, urun } = await params;
  const supabase = await createClient();

  const [{ data: catData }, { data: prodData }] = await Promise.all([
    supabase.from("categories").select("*").eq("slug", kategori).single(),
    supabase.from("products").select("*").eq("slug", urun).single(),
  ]);

  if (!catData || !prodData) return notFound();

  const cat: Category = catData;
  const product: Product = prodData;

  const { data: relatedData } = await supabase
    .from("products")
    .select("id, name, slug, image_url")
    .contains("category_ids", [cat.id])
    .eq("is_active", true)
    .neq("id", product.id)
    .limit(12);

  const related = relatedData || [];
  const allImages = Array.from(
    new Set([product.image_url, ...(product.images || [])].filter(Boolean))
  ) as string[];
  const specs: ProductSpec[] = product.specs || [];
  const highlights: string[] = product.highlights || [];
  const useCases: string[] = product.use_cases || [];

  return (
    <div className="bg-white">
      <div className="bg-navy-950 px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <nav className="flex items-center gap-2 text-xs text-zinc-500">
            <Link href="/urunler" className="hover:text-accent transition-colors">
              Ürünler
            </Link>
            <span>/</span>
            <Link
              href={`/urunler/${cat.slug}`}
              className="hover:text-accent transition-colors"
            >
              {cat.name}
            </Link>
            <span>/</span>
            <span className="line-clamp-1 text-zinc-300">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Resimler */}
          <ProductGallery images={allImages} title={product.name} />

          {/* Bilgiler */}
          <div>
            <h1 className="text-2xl font-black leading-tight text-navy-950 sm:text-3xl">
              {product.name}
            </h1>
            <div className="mt-6">
              <QuoteButton productName={product.name} />
            </div>

            {highlights.length > 0 && (
              <div className="mt-8 rounded-2xl bg-navy-950 p-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-accent">
                  Öne Çıkan Özellikler
                </p>
                <ul className="space-y-2">
                  {highlights.map((h: string) => (
                    <li key={h} className="flex gap-2 text-sm text-zinc-300">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <ProductTabs
              description={product.description}
              specs={specs}
              standards={product.standards}
              useCases={useCases}
            />
          </div>
        </div>

        <RelatedProductsCarousel
          categoryName={cat.name}
          categorySlug={cat.slug}
          items={related}
        />
      </div>
    </div>
  );
}
