import { SITE } from "./config";

/**
 * Brand copy. The FAQ is the SEO-facing "who are we" section (modelled on Broken Planet's Q&A article).
 * Anything marked TODO needs a real answer from the brand before launch.
 */

export const BRAND_STORY = {
  heading: `${SITE.name} — Heavyweight essentials, nothing extra`,
  body: [
    `${SITE.name} is an independent clothing label making heavyweight essentials in a short, considered palette of cream, stone and charcoal.`,
    "Every piece lists its exact fabric weight, fit and care, so you know what you're buying before it arrives.",
  ],
};

export const FAQ: { question: string; answer: string }[] = [
  {
    question: `What does ${SITE.name} mean?`,
    answer:
      "Seiri (整理) and Seiton (整頓) are the first two steps of 5S, a Japanese method for keeping a space in order. Seiri means sort: keep only what's needed. Seiton means set in order: a place for everything. The brand applies both to clothing: fewer, better pieces, each with a clear purpose.",
  },
  {
    question: `What kind of clothing does ${SITE.name} make?`,
    answer:
      "Heavyweight basics, starting with a single hoodie. The designs are quiet, with no large logos, so the weight, cut and fabric do the work.",
  },
  {
    question: "Why heavyweight?",
    answer:
      "Heavier fabric drapes better, holds its shape after washing and lasts longer. Each product page lists its exact weight in GSM (grams per square metre) so you can compare.",
  },
  {
    question: "When does the first drop launch?",
    answer:
      "Drop 001 is a single piece: the Heavyweight Hoodie in charcoal. It opens at the time shown in the countdown at the top of the site. Join Private Access to hear about it first and get 10% off your first order.",
  },
  {
    question: "How do drops work?",
    answer:
      "New pieces are released in small batches at a set time. Until a drop opens, its products are visible but can't be bought. Once a size sells out it's marked as sold out, and restocks are announced to Private Access members first.",
  },
  {
    question: "Where do you ship?",
    // TODO: confirm shipping destinations and prices.
    answer:
      "At launch we ship across the UK. Delivery prices are shown at checkout, and UK orders over £150 ship free.",
  },
  {
    question: "Can I return an order?",
    // TODO: confirm the returns window and process.
    answer: "Yes. Full details of the returns policy are on the Returns page.",
  },
];

export interface InfoPage {
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
}

// TODO: every page below is a placeholder until the brand writes its policies.
export const INFO_PAGES: Record<string, InfoPage> = {
  shipping: {
    title: "Shipping",
    intro: "Shipping details will be confirmed before launch.",
    sections: [
      { heading: "UK delivery", body: "Standard delivery takes 2–4 working days. Orders over £150 ship free." },
      { heading: "International", body: "International shipping is not available yet." },
    ],
  },
  returns: {
    title: "Returns & exchanges",
    intro: "The returns policy will be published before launch.",
    sections: [{ heading: "Policy", body: "To be confirmed." }],
  },
  "size-guide": {
    title: "Size guide",
    intro: "Exact garment measurements will be added for each product before launch.",
    sections: [
      {
        heading: "Fit",
        body: "Everything is cut boxy and oversized. Take your usual size for the intended fit, or size down for a closer one.",
      },
    ],
  },
  contact: {
    title: "Contact",
    intro: "Questions about an order or the brand? Get in touch.",
    sections: [{ heading: "Email", body: SITE.contactEmail }],
  },
  terms: {
    title: "Terms & conditions",
    intro: "Terms of sale will be published before launch.",
    sections: [],
  },
  privacy: {
    title: "Privacy policy",
    intro: "The privacy policy will be published before launch.",
    sections: [],
  },
};
