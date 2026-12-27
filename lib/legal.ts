// 1. FILL IN your real details. Anything in [BRACKETS] shows on the live page.
export const BUSINESS = {
  brand: "Interlude Hour",
  legalName: "[LEGAL NAME OF OWNER OR REGISTERED BUSINESS]",
  email: "[SUPPORT EMAIL]",
  phone: "[PHONE NUMBER]",
  address: "[FULL BUSINESS ADDRESS WITH PIN CODE]",
  city: "[CITY FOR LEGAL DISPUTES]",
  grievanceOfficer: "[NAME OF PERSON HANDLING COMPLAINTS]",
  updated: "[DATE YOU PUBLISH]",
};

// 2. CHECK these. They are suggestions, not your agreed policy.
export const RULES = {
  noticeDays: 15, // notice needed to stop a retainer
  refundRequestDays: 7, // time to report a wrong or duplicate charge
  refundWorkingDays: "5 to 7", // time to send an approved refund
  startWorkingDays: 5, // time to begin after payment and onboarding
};

type Page = {
  title: string;
  sections: [heading: string, paragraphs: string[]][];
};
const B = BUSINESS,
  R = RULES;

export const PAGES: Record<string, Page> = {
  terms: {
    title: "Terms and Conditions",
    sections: [
      [
        "About us",
        [
          `This website is run by ${B.legalName}, trading as ${B.brand}. By using the site or buying our services, you agree to these terms.`,
        ],
      ],
      [
        "Our services",
        [
          "We provide digital marketing and brand management services, including social media management and content creation. The scope, deliverables, price and term of your plan are confirmed to you in writing before you pay.",
        ],
      ],
      [
        "Payments",
        [
          "Prices are in Indian rupees. Any applicable taxes are shown before payment. Payments are processed by Razorpay.",
          "Discounts apply only when confirmed in writing on your quote or invoice.",
        ],
      ],
      [
        "Your responsibilities",
        [
          "Give us accurate information, timely approvals and any access we need. You confirm you have the right to use the material you send us. Delays in approvals may delay delivery.",
        ],
      ],
      [
        "Ownership",
        [
          "Once you have paid in full, you own the final content we made for you. Third-party material, such as music, fonts and stock images, stays under its own licence.",
        ],
      ],
      [
        "Results",
        [
          "We do not guarantee follower numbers, reach, sales or other results. Social platforms can change their rules and algorithms at any time.",
        ],
      ],
      [
        "Liability",
        [
          "As far as the law allows, our total liability for a service is limited to the amount you paid us for it. This does not limit any right you have by law.",
        ],
      ],
      [
        "Law and disputes",
        [
          `Indian law applies. Courts in ${B.city} have jurisdiction, subject to your legal rights as a consumer.`,
        ],
      ],
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    sections: [
      [
        "What we collect",
        [
          "Your name, email, phone number, business details and anything you send through our forms or email signup.",
          "Content and account access you share so we can do our work.",
          "Payment status and transaction IDs. Card, UPI and bank details are entered with Razorpay, and we do not store them.",
        ],
      ],
      [
        "Why we collect it",
        [
          "To reply to enquiries, deliver services, take payments, keep records required by law, handle internship applications and send updates you asked for.",
        ],
      ],
      [
        "Who we share it with",
        [
          "Service providers that help us run the business, such as Razorpay, our website host and our form and email tools, and authorities when the law requires it. We do not sell your data.",
        ],
      ],
      [
        "How long we keep it",
        [
          "Only as long as needed for the purposes above or as the law requires.",
        ],
      ],
      [
        "Your choices",
        [
          `You can ask to see, correct or delete your data, or withdraw consent, by writing to ${B.email}. You can unsubscribe from emails at any time.`,
        ],
      ],
      [
        "Under 18s",
        [
          "If you are under 18, please ask a parent or guardian to contact us or submit any form for you.",
        ],
      ],
      ["Complaints", [`Contact ${B.grievanceOfficer} at ${B.email}.`]],
    ],
  },
  "refund-policy": {
    title: "Cancellation and Refund Policy",
    sections: [
      [
        "Cancelling before work starts",
        [
          "Cancel before we begin work and we will refund what you paid in full.",
        ],
      ],
      [
        "Cancelling after work starts",
        [
          `Give ${R.noticeDays} days’ written notice to stop a retainer. You pay for work done and the notice period, and we refund any remaining advance. Discounts that depended on a longer term or upfront payment may be recalculated.`,
        ],
      ],
      [
        "When we refund",
        [
          `We refund duplicate charges, wrong amounts and services we cannot deliver. Report a wrong or duplicate charge within ${R.refundRequestDays} days where possible.`,
          "Completed and approved work is not refundable, except where the law requires it.",
        ],
      ],
      [
        "How to ask",
        [`Email ${B.email} with your name, invoice number and reason.`],
      ],
      [
        "Refund timeline",
        [
          `Approved refunds are sent to your original payment method within ${R.refundWorkingDays} working days. Your bank may take extra time to show the money.`,
        ],
      ],
    ],
  },
  "shipping-policy": {
    title: "Shipping and Delivery Policy",
    sections: [
      [
        "No physical shipping",
        [
          "We sell digital services. Nothing is shipped, and there are no shipping charges.",
        ],
      ],
      [
        "When work starts",
        [
          `We start within ${R.startWorkingDays} working days of receiving payment and your onboarding details.`,
        ],
      ],
      [
        "How we deliver",
        [
          "Content is shared by email or an agreed online folder, or published to your social accounts, on the schedule we agree with you.",
        ],
      ],
      [
        "Delays",
        [
          `We will tell you about any delay. If something has not arrived, contact ${B.email} or ${B.phone}.`,
        ],
      ],
    ],
  },
  contact: {
    title: "Contact Us",
    sections: [
      ["Business", [B.legalName, `Trading as ${B.brand}`]],
      ["Email", [B.email]],
      ["Phone", [B.phone]],
      ["Address", [B.address]],
      ["Complaints", [`${B.grievanceOfficer}, ${B.email}`]],
    ],
  },
};
