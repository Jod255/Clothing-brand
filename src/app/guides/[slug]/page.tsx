import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/layout/JsonLd";
import { PageHeading } from "@/components/layout/PageHeading";
import { ProductGrid } from "@/components/product/ProductGrid";
import { buttonClass } from "@/components/ui/button";
import { getProducts } from "@/lib/catalog";
import { SITE } from "@/lib/config";
import { getSiteUrl } from "@/lib/env";
import { GUIDES } from "@/lib/guides";

export const revalidate = 60;

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) return {};
  const canonical = `/guides/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical },
    openGraph: {
      title: guide.title,
      description: guide.description,
      url: canonical,
      siteName: SITE.name,
      type: "article",
      locale: "en_GB",
    },
  };
}

export default async function GuidePage({ params }: Params) {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) notFound();

  const products = await getProducts({ category: "hoodies" });
  const siteUrl = getSiteUrl();

  return (
    <article className="mx-auto max-w-[1600px] px-4 py-14 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
            { "@type": "ListItem", position: 2, name: guide.heading, item: `${siteUrl}/guides/${guide.slug}` },
          ],
        }}
      />
      <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <div className="max-w-3xl">
          <PageHeading title={guide.heading}>
            <p className="mt-6 text-lg leading-relaxed text-stone">{guide.intro}</p>
          </PageHeading>
          <div className="space-y-10">
            {guide.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="font-display text-lg font-bold uppercase tracking-[0.04em]">{s.heading}</h2>
                <p className="mt-3 leading-relaxed text-stone">{s.body}</p>
              </section>
            ))}
          </div>
          <Link href="/collections/hoodies" className={buttonClass("solid", "mt-10")}>
            Shop hoodies
          </Link>
        </div>
        <aside aria-label="Shop" className="lg:sticky lg:top-24 lg:self-start">
          <ProductGrid products={products.slice(0, 1)} />
        </aside>
      </div>

      <nav aria-label="More guides" className="mt-20 border-t border-line pt-8">
        <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.16em]">More guides</h2>
        <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
          {GUIDES.filter((g) => g.slug !== guide.slug).map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="text-sm text-stone underline underline-offset-4 hover:text-charcoal">
                {g.navLabel}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}
