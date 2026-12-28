import { BRAND_STORY } from "@/lib/content";

/** The brand's philosophy, closing on its motto. */
export function BrandStory() {
  return (
    <section id="about" className="scroll-mt-24 border-y border-line px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-3xl font-extrabold uppercase leading-[1.02] sm:text-5xl">
          {BRAND_STORY.heading}
        </h2>
        <p lang="ja" className="mt-6 text-xl font-bold tracking-[0.1em]">
          {BRAND_STORY.japanese}
        </p>
        {BRAND_STORY.body.map((p) => (
          <p key={p} className="mx-auto mt-6 max-w-2xl leading-relaxed text-stone">
            {p}
          </p>
        ))}
        <p className="mt-10 font-display text-lg font-extrabold uppercase tracking-[0.08em]">{BRAND_STORY.closing}</p>
      </div>
    </section>
  );
}
