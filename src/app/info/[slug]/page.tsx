import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeading } from "@/components/layout/PageHeading";
import { INFO_PAGES } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(INFO_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const page = INFO_PAGES[slug];
  return page
    ? { title: page.title, description: page.intro, alternates: { canonical: `/info/${slug}` } }
    : {};
}

export default async function InfoPage({ params }: Params) {
  const page = INFO_PAGES[(await params).slug];
  if (!page) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <PageHeading title={page.title}>
        <p className="mt-4 text-stone">{page.intro}</p>
      </PageHeading>
      <div className="space-y-8">
        {page.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.08em]">{s.heading}</h2>
            <p className="mt-2 leading-relaxed text-stone">{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
