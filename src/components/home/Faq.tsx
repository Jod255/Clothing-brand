import { FAQ } from "@/lib/content";
import { AccordionItem } from "../ui/AccordionItem";

/** Brand Q&A, emitted as FAQPage structured data so search engines can show it as rich results. */
export function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <section id="faq" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto grid max-w-[1600px] gap-10 lg:grid-cols-[1fr_2fr]">
        <div>
          <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-stone">
            Questions
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold uppercase leading-none sm:text-4xl">
            About the brand
          </h2>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {FAQ.map((item) => (
            <AccordionItem key={item.question} title={item.question}>
              {item.answer}
            </AccordionItem>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </section>
  );
}
