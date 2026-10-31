import Link from "next/link";
import { BRAND_STORY } from "@/lib/content";

/** Khair-style SEO block: a headline naming the brand and what it makes, with a link into the catalogue. */
export function BrandStory() {
  return (
    <section id="about" className="scroll-mt-24 border-y border-line px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-3xl font-extrabold uppercase leading-[1.02] sm:text-5xl">
          {BRAND_STORY.heading}
        </h2>
        {BRAND_STORY.body.map((p) => (
          <p key={p} className="mx-auto mt-6 max-w-2xl leading-relaxed text-stone">
            {p}
          </p>
        ))}
        <p className="mt-8 text-sm text-stone">
          Start with{" "}
          <Link href="/shop" className="text-charcoal underline underline-offset-4">
            the first piece
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
