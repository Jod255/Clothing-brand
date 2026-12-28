import { FAQ_GROUPS } from "@/lib/content";
import { JsonLd } from "../layout/JsonLd";
import { AccordionItem } from "../ui/AccordionItem";

/** Customer questions, emitted as FAQPage structured data so search engines can read them. */
export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto grid max-w-[1600px] gap-10 lg:grid-cols-[1fr_2fr]">
        <h2 className="font-display text-3xl font-extrabold uppercase leading-none sm:text-4xl">FAQs</h2>
        <div className="space-y-12">
          {FAQ_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-stone">
                {group.title}
              </h3>
              <div className="divide-y divide-line border-y border-line">
                {group.items.map((item) => (
                  <AccordionItem key={item.question} title={item.question} headingLevel={4}>
                    {item.answer}
                  </AccordionItem>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ_GROUPS.flatMap((g) => g.items).map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
    </section>
  );
}
