import { SHIPPING, SITE } from "./config";
import { formatPrice } from "./format";

/** Brand copy. Anything marked TODO needs a real answer from the brand before launch. */

export const BRAND_STORY = {
  heading: "A philosophy in every piece.",
  japanese: "整理 ・ 整頓",
  body: [
    "Life is about knowing what matters, what to leave behind and what defines you. Rooted in the Japanese principles of Seiri and Seiton, our philosophy is simple: remove the unnecessary and make room for what matters.",
    "We believe clothing should be more than something you wear. It should reflect who you are, how you carry yourself and the standards you set.",
    "Through considered design, refined silhouettes and uncompromising quality, we create pieces that stand apart without needing to stand out loudly.",
  ],
  closing: "Purpose over excess.",
};

const RETURNS_DAYS = 14;

export const FAQ_GROUPS: { title: string; items: { question: string; answer: string }[] }[] = [
  {
    title: "Sizing & fit",
    items: [
      {
        question: "Is the hoodie oversized?",
        answer:
          "Yes. Our hoodie is designed with an oversized silhouette, dropped shoulders and a relaxed structure for a comfortable, substantial fit.",
      },
      {
        question: "What if I order the wrong size?",
        answer:
          "If your item is eligible for a return or exchange, you can request a different size in accordance with our Returns Policy.",
      },
    ],
  },
  {
    title: "Delivery & orders",
    items: [
      {
        question: "How long does delivery take?",
        answer:
          "UK delivery typically takes 2 to 4 working days after dispatch. You'll receive tracking information once your order has been shipped.",
      },
      {
        question: "Do you offer international shipping?",
        answer: `Not yet. We currently deliver within the UK only, and we aim to make ${SITE.name} available further afield in future.`,
      },
      {
        question: "Can I track my order?",
        answer:
          "Yes. Once your order has been dispatched, you'll receive a confirmation email containing your tracking details.",
      },
      {
        question: "Can I change or cancel my order?",
        answer:
          "Please contact us as soon as possible if you need to make a change. Once an order has been processed or dispatched, changes may no longer be possible.",
      },
    ],
  },
  {
    title: "Returns & refunds",
    items: [
      {
        question: "What is your returns policy?",
        answer: `Eligible items can be returned within ${RETURNS_DAYS} days of delivery, provided they meet our returns conditions. Please see our Returns Policy for full details.`,
      },
      {
        question: "How long do refunds take?",
        answer:
          "Once your return has been received and inspected, approved refunds will be issued to your original payment method. Your bank or payment provider may take additional working days to process the refund.",
      },
      {
        question: "Can I exchange my hoodie for another size?",
        answer:
          "Yes, subject to availability and our exchange policy. Please contact our customer support team to arrange an exchange.",
      },
      {
        question: "Can I return an item I've worn?",
        answer:
          "Items should be returned unworn, unwashed and in their original condition, with all original tags attached, unless the item is faulty.",
      },
      {
        question: "What if my order arrives damaged or faulty?",
        answer:
          "Please contact us with your order number and photographs of the issue. We'll review the problem and arrange an appropriate solution.",
      },
    ],
  },
];

export interface InfoPage {
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
}

// TODO: the brand needs to review these policies before relying on them.
export const INFO_PAGES: Record<string, InfoPage> = {
  shipping: {
    title: "Shipping",
    intro: "UK delivery times, costs and tracking.",
    sections: [
      {
        heading: "UK delivery",
        body: `Standard delivery costs ${formatPrice(SHIPPING.standardPence)} and typically takes 2 to 4 working days after dispatch. Orders over ${formatPrice(SHIPPING.freeOverPence)} ship free.`,
      },
      {
        heading: "Pre-orders",
        body: "Pre-order pieces are paid for when you order and sent once they're ready. The delivery time above starts from dispatch.",
      },
      { heading: "Tracking", body: "We'll email your tracking details once your order has been dispatched." },
      { heading: "International", body: "We currently deliver within the UK only." },
    ],
  },
  returns: {
    title: "Returns & exchanges",
    intro: `Eligible items can be returned within ${RETURNS_DAYS} days of delivery.`,
    sections: [
      {
        heading: "Start a return",
        body: `Email ${SITE.contactEmail} with your order number within ${RETURNS_DAYS} days of delivery and we'll confirm the next steps.`,
      },
      {
        heading: "Return address",
        body: `${SITE.name}, ${SITE.address}. Please email us first and include your order number in the parcel.`,
      },
      {
        heading: "Return postage",
        body: "You arrange and pay for the postage when you send an item back. If it's faulty, damaged or not as described, we cover the cost. We recommend a tracked service and keeping your proof of postage.",
      },
      {
        heading: "Condition",
        body: "Items should be unworn, unwashed and in their original condition, with all original tags attached, unless the item is faulty.",
      },
      {
        heading: "Refunds",
        body: "Once your return has been received and inspected, approved refunds go to your original payment method. Your bank or payment provider may take additional working days to process it.",
      },
      {
        heading: "Exchanges",
        body: "You can exchange for another size, subject to availability. Contact us to arrange it.",
      },
      {
        heading: "Damaged or faulty items",
        body: "Send us your order number and photographs of the issue. We'll review it and arrange a solution.",
      },
      { heading: "Your rights", body: "This policy doesn't affect your statutory rights." },
    ],
  },
  "size-guide": {
    title: "Size guide",
    intro: "Exact garment measurements will be added for each product before launch.",
    sections: [
      {
        heading: "Fit",
        body: "Our hoodie is oversized, with dropped shoulders and a relaxed structure. Take your usual size for the intended fit, or size down for a closer one.",
      },
    ],
  },
  contact: {
    title: "Contact",
    intro: "Questions about an order or the brand? Get in touch.",
    sections: [
      { heading: "Email", body: SITE.contactEmail },
      { heading: "Address", body: `${SITE.name}, ${SITE.address}` },
    ],
  },
  terms: {
    title: "Terms & conditions",
    intro: `These terms apply when you buy from ${SITE.name}. Last updated 28 December 2026.`,
    sections: [
      {
        heading: "About us",
        body: `This website is run by ${SITE.legalName}, trading as ${SITE.name}. Our address is ${SITE.address}. You can email us at ${SITE.contactEmail}.`,
      },
      {
        heading: "Your order",
        body: "Your order is an offer to buy. The contract between us starts when we email to confirm your order. If we can't accept it, for example because an item has sold out or was priced wrongly by mistake, we'll tell you and refund anything you've paid.",
      },
      {
        heading: "Prices and payment",
        body: "Prices are in pounds sterling and include any VAT that applies. You pay in full when you order, through Stripe. Offers and discount codes can end or change, but not for an order we've already confirmed.",
      },
      {
        heading: "Pre-orders",
        body: "A pre-order is paid for now and sent later. The estimated dispatch date is shown on the product page and at checkout, and by ordering you agree to it. If the date moves, we'll email you, and you can wait or cancel for a full refund. You can also cancel a pre-order for a full refund at any time before it's dispatched.",
      },
      {
        heading: "Delivery",
        body: `We deliver within the UK only. Standard delivery costs ${formatPrice(SHIPPING.standardPence)}, or is free on orders of ${formatPrice(SHIPPING.freeOverPence)} or more, and typically takes 2 to 4 working days after dispatch. We're responsible for your order until it reaches you.`,
      },
      {
        heading: "Your right to cancel",
        body: `You can cancel for any reason up to ${RETURNS_DAYS} days after the day you receive your order. Email ${SITE.contactEmail} with your name, order number and a clear statement that you want to cancel. Then send the item back within 14 days of telling us, to ${SITE.address}. You arrange and pay for the return postage, unless the item is faulty or not as described.`,
      },
      {
        heading: "Refunds after cancelling",
        body: "We'll refund the price and the standard delivery charge within 14 days of getting the item back, or of receiving proof that you've sent it if that's sooner. The refund goes to your original payment method. We may reduce it if the item has been handled more than you would need to in a shop, for example if it has been worn or washed.",
      },
      {
        heading: "Faulty items",
        body: "Items must be as described, fit for purpose and of satisfactory quality. If yours isn't, you can reject it for a full refund within 30 days of receiving it. After that, you may be entitled to a repair, a replacement or a refund. We cover the return postage for items that are faulty or not as described.",
      },
      {
        heading: "Product images",
        body: "We try to show colours accurately, but they can look slightly different on your screen.",
      },
      {
        heading: "Our responsibility to you",
        body: "We're responsible for losses you suffer that were a foreseeable result of us breaking these terms. We aren't responsible for business losses, or for delays outside our control if we tell you promptly and do what we can to limit them. Nothing in these terms limits our liability where the law doesn't allow it, or affects your statutory rights.",
      },
      {
        heading: "Website content",
        body: `The ${SITE.name} name, text, images and designs on this site belong to us or our licensors. Please ask before using them commercially.`,
      },
      {
        heading: "Law and complaints",
        body: `If something has gone wrong, email ${SITE.contactEmail} first so we can try to fix it. These terms are governed by the law of England and Wales. If you live in Scotland or Northern Ireland, you can also bring a claim in your local courts and keep the protection of your local consumer law.`,
      },
    ],
  },
  privacy: {
    title: "Privacy policy",
    intro: `How ${SITE.name} uses your personal information, and the choices you have. Last updated 28 December 2026.`,
    sections: [
      {
        heading: "Who we are",
        body: `${SITE.legalName}, trading as ${SITE.name}, is responsible for the personal information collected through this website. For anything to do with your data, email ${SITE.contactEmail} or write to ${SITE.address}.`,
      },
      {
        heading: "What we collect",
        body: "When you order: your name, email, delivery address, and what you bought and paid. When you join S&S Club or our email list: your email address, where on the site you signed up, and when. When you sign in: your email address and sign-in records. When you contact us: whatever you send. Our hosting providers also process technical data, such as your IP address, to run the site and keep it secure.",
      },
      {
        heading: "Card details",
        body: "Payments are handled by Stripe. Your full card details go directly to Stripe, and we never see or store them.",
      },
      {
        heading: "Why we use it",
        body: "To take payment, deliver your order, and handle returns and your account, because we need to in order to carry out our contract with you. To keep tax and accounting records, because the law requires it. To keep the site secure and prevent fraud, because we have a legitimate interest in doing so. To send you marketing emails, only with your consent.",
      },
      {
        heading: "Marketing emails",
        body: `If you sign up, we'll email you about drops, offers and early access. You can stop at any time by emailing ${SITE.contactEmail}. We'll still send emails you need, such as order updates.`,
      },
      {
        heading: "Who we share it with",
        body: "Companies that help us run the store, and only for that purpose: Stripe (payments), Supabase (database and accounts), Vercel (website hosting), Resend (sign-in emails) and our delivery carriers. We may also share information where the law requires it. We don't sell your data.",
      },
      {
        heading: "Data outside the UK",
        body: "Some of these companies process data outside the UK. When that happens, the transfer must be covered by safeguards recognised in UK law, such as adequacy regulations or approved contract terms.",
      },
      {
        heading: "How long we keep it",
        body: "Order records for up to six years after the end of the tax year they relate to. Marketing sign-ups until you unsubscribe. Account details until you ask us to delete your account. Messages for as long as we need them to deal with your question.",
      },
      {
        heading: "Cookies and browser storage",
        body: "We only use storage the site needs to work. Signing in sets cookies that keep you signed in. Your basket, and whether you've already seen the S&S Club pop-up, are saved in your own browser. Stripe uses its own cookies on its checkout page. We don't use advertising or analytics cookies.",
      },
      {
        heading: "Your rights",
        body: `You can ask for a copy of your data, or ask us to correct it, delete it, restrict how we use it or transfer it. You can object to how we use it, and withdraw consent at any time. Email ${SITE.contactEmail} and we'll reply within one month.`,
      },
      {
        heading: "Complaints",
        body: "Please contact us first so we can try to put it right. You can also complain to the Information Commissioner's Office at ico.org.uk.",
      },
    ],
  },
};
