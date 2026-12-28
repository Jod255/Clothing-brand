/**
 * Search landing pages, served at /guides/<slug>. Each one targets a different search and has to be useful
 * on its own: near-duplicate keyword pages get ignored or penalised by Google.
 * Add an entry here and it appears in the footer, site search and sitemap.
 */
export interface Guide {
  slug: string;
  /** Short name for the footer and search. */
  navLabel: string;
  /** Page <title>, without the brand name. */
  title: string;
  description: string;
  heading: string;
  intro: string;
  sections: { heading: string; body: string }[];
}

export const GUIDES: Guide[] = [
  {
    slug: "oversized-hoodies-uk",
    navLabel: "Oversized hoodies",
    title: "Oversized Hoodies UK: How They Should Fit",
    description:
      "How an oversized hoodie should fit, whether to size up or down, and how to wear one. Shop oversized hoodies from SEIRI & SEITON, delivered in the UK.",
    heading: "Oversized hoodies",
    intro:
      "A good oversized hoodie is drawn that way from the start. It isn't a regular hoodie in a bigger size, and you can see the difference at the shoulder.",
    sections: [
      {
        heading: "What makes a hoodie oversized",
        body: "Look at three places. The shoulder seam sits below your natural shoulder, the body has room through the chest, and the sleeves are fuller so they stack at the cuff. The length should stay close to a regular hoodie. If the hem reaches mid-thigh, it's probably just too big.",
      },
      {
        heading: "Should you size up?",
        body: "Usually not. When a hoodie is already cut oversized, your normal size gives the intended shape. Sizing up adds length as well as width. If you'd like a closer fit, go down one size instead.",
      },
      {
        heading: "How to wear one",
        body: "Let the hoodie be the widest thing in the outfit, or match its volume on purpose. Straight or tapered trousers keep the shape clean, while wide-leg trousers work best when the hem of the hoodie sits near the waist.",
      },
      {
        heading: "Our cut",
        body: "The BLCK ORIGIN Hoodie has an oversized silhouette, dropped shoulders and a relaxed structure. Take your usual size for the fit we designed.",
      },
    ],
  },
  {
    slug: "heavyweight-hoodies",
    navLabel: "Heavyweight hoodies",
    title: "Heavyweight Hoodies: GSM Explained",
    description:
      "What GSM means, what counts as a heavyweight hoodie, and how to wash one so it keeps its shape. A plain guide from UK label SEIRI & SEITON.",
    heading: "Heavyweight hoodies",
    intro:
      "Fabric weight decides how a hoodie hangs, how warm it is and how well it holds its shape. Here's how to read the number on the label.",
    sections: [
      {
        heading: "What GSM means",
        body: "GSM stands for grams per square metre. It measures how much one square metre of the fabric weighs, so a higher number means a denser, heavier cloth. It says nothing about quality by itself: fibre, knit and finishing matter too.",
      },
      {
        heading: "What counts as heavyweight",
        body: "There's no official cut-off. As a rough guide, hoodies under 280 GSM feel light, 280 to 350 is the middle ground, and most brands use heavyweight for anything from about 350 to 400 GSM upwards.",
      },
      {
        heading: "Why choose a heavier hoodie",
        body: "Heavier fleece drapes with more structure, so the hood stands up and the body doesn't cling. It's warmer, too. The trade-off is that it takes longer to dry and can be too much in summer.",
      },
      {
        heading: "How to look after it",
        body: "Wash cold and inside out, with similar colours. Reshape it while damp and dry it flat, because a wet heavyweight hoodie can stretch under its own weight on a hanger. Skip the tumble dryer.",
      },
    ],
  },
  {
    slug: "washed-charcoal-grey-hoodies",
    navLabel: "Washed charcoal hoodies",
    title: "Washed Charcoal Grey Hoodies: Colour & Styling",
    description:
      "What a washed charcoal grey hoodie looks like, what to wear with it and how to keep the colour. See the BLCK ORIGIN Hoodie from SEIRI & SEITON.",
    heading: "Washed charcoal grey hoodies",
    intro:
      "Washed charcoal sits between black and grey. It's softer than a flat black and easier to wear every day.",
    sections: [
      {
        heading: "What washed means",
        body: "A washed finish gives the fabric a slightly faded, lived-in tone instead of one flat colour. Seams and edges often look a touch lighter, which shows off how the garment is built.",
      },
      {
        heading: "What to wear with it",
        body: "Cream, stone and off-white bring out the warmth in the grey. Black trousers make it look sharper, and raw or mid-blue denim is the easy option. If you're wearing grey on grey, keep a clear step between the two shades.",
      },
      {
        heading: "Charcoal or black?",
        body: "Choose black for the strongest contrast. Choose charcoal if you want something that pairs with navy and brown more easily, and that shows less lint and fading over time.",
      },
      {
        heading: "Keeping the colour",
        body: "Wash cold, inside out, with dark colours, and dry it away from direct sun. Some softening of the tone over time is normal for a washed finish.",
      },
    ],
  },
  {
    slug: "seiri-seiton-meaning",
    navLabel: "Seiri & Seiton meaning",
    title: "Seiri and Seiton Meaning (整理 ・ 整頓)",
    description:
      "Seiri (整理) means to sort and Seiton (整頓) means to set in order. Learn where the two Japanese principles come from and how they shape our clothing.",
    heading: "What do Seiri and Seiton mean?",
    intro:
      "Seiri (整理) means to sort. Seiton (整頓) means to set in order. Together they describe deciding what matters, then giving it a proper place.",
    sections: [
      {
        heading: "Seiri (整理): sort",
        body: "Seiri is the act of separating what you need from what you don't, and letting the rest go. It comes first because there's no use organising things you shouldn't have kept.",
      },
      {
        heading: "Seiton (整頓): set in order",
        body: "Seiton is arranging what's left so that everything has a place and is easy to find and use. The aim is order that helps you, not tidiness for show.",
      },
      {
        heading: "Where the terms come from",
        body: "They're everyday Japanese words, and also the first two steps of 5S, a workplace method associated with Japanese manufacturing. The other three are Seiso (clean), Seiketsu (standardise) and Shitsuke (sustain).",
      },
      {
        heading: "What it means for our clothing",
        body: "We remove the unnecessary and make room for what matters. In practice that means a small collection, considered design and refined silhouettes. Purpose over excess.",
      },
    ],
  },
];
