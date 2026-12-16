import type { SiteContent } from "./types";

/** Source: steering-stemaa/docs/site/2026-12-17-copy-v2-en.md (the copy file is authoritative). */
export const en: SiteContent = {
  description:
    "STEMAA carries out research and innovation work in data, AI and embedded systems, advises technical leadership and builds the systems, for transport, hospitals, hospitality and industry.",
  menu: {
    research: "Research",
    advisory: "Advisory",
    delivery: "Delivery",
    sectors: "Sectors",
    method: "Method",
    contact: "Contact",
  },
  menuLabel: "Menu",
  homeLabel: "STEMAA — home",
  langLabel: "Language",
  legalLink: "Privacy & Legal",
  cta: "Get in touch",
  skipLink: "Skip to content",

  sections: {
    research: {
      title: "Research",
      hook: "When the answer does not exist yet.",
      paragraphs: [
        "Some problems have no off-the-shelf solution. The state of the art stops short, or does not fit your constraints of cost, hardware or time.",
        "STEMAA takes on these questions. We define the hard problem, review what has already been tried, build a protocol and an instrumented prototype, then measure.",
        "You receive a measured result, the method to reproduce it and a clear conclusion, including when it is negative.",
        "Every study leaves a written record: state of the art, hard problem, protocol, measurements, conclusion.",
      ],
      list: {
        title: "Current topics",
        items: [
          "Speech and signal on noisy channels and constrained hardware",
          "Decision-making under constraints and uncertainty",
          "Safeguards and authorization for AI agents",
        ],
      },
    },
    advisory: {
      title: "Advisory",
      hook: "Decide before you build.",
      paragraphs: [
        "In data, AI and embedded systems, the options are many and most are expensive to undo.",
        "STEMAA helps leadership choose: what to build, what to buy, what is better left aside, and in what order.",
        "We read the code and the architecture, we talk to the teams, then we deliver a written, reasoned opinion that you can challenge.",
      ],
      list: {
        title: "Engagements",
        items: [
          "Data and AI roadmap",
          "Architecture audit",
          "Build-or-buy decision",
          "Part-time technical leadership",
        ],
      },
    },
    delivery: {
      title: "Delivery",
      hook: "Systems that hold up in operation.",
      paragraphs: [
        "A prototype proves an idea works. A system has to work every day, on real hardware, with imperfect data, in the hands of teams who have other things to do.",
        "We design and build these systems:",
      ],
      closing:
        "We deliver what we have measured, not what we promised. And we document everything so your teams no longer need us.",
      list: {
        items: [
          "Data platforms and real-time processing",
          "AI systems, from models to agents, with their evaluation",
          "Embedded systems, from signal processing to software and hardware",
        ],
      },
    },
    sectors: {
      title: "Sectors",
      hook: "Where operations never stop.",
      paragraphs: [
        "Transport networks, hospitals, hotels, factories: these places run day and night, with equipment, sensors and teams whose work cannot wait.",
        "The systems we design for them are built to last, to fit with what is already in place and to stay understandable to the people who operate them.",
      ],
      list: { items: ["Transport", "Hospital operations", "Hospitality", "Industry"] },
      note: "In hospitals, we work on logistics, energy, equipment and flows. We do not process health data and we do not design medical devices.",
    },
    method: {
      title: "Method",
      hook: "Measure, then decide.",
      paragraphs: ["Each step ends with a deliverable, and you can stop at any of them."],
      steps: [
        { title: "Frame", text: "The problem, the success criterion, what is already known. In writing, before any commitment." },
        { title: "Crack the hard problem", text: "A protocol, a prototype, measurements." },
        { title: "Decide", text: "Continue, change course or stop, based on the results." },
        {
          title: "Go live",
          text: "Transfer, production rollout, support until your teams take over, following a plan set at the framing stage.",
        },
      ],
      terms: {
        title: "Working terms",
        items: [
          "Confidentiality signed before the first exchange.",
          "Ownership of results set in writing at the framing stage.",
          "The person who frames the work is the person who does it.",
        ],
      },
    },
  },

  contact: {
    title: "Contact",
    hook: "An open technical question?",
    paragraphs: ["Describe it in a few lines: the context, what is blocking, what has already been tried."],
    firstStep: "First step: a short, fixed-price written framing.",
    address: "STEMAA · Marseille, France",
    form: {
      legend: "Write from the site",
      name: "Name",
      email: "Email address",
      message: "Message",
      submit: "Send",
      sending: "Sending…",
      success: "Thank you, your message has arrived.",
      error: "Sending failed. Write to us directly at contact@stemaa.com.",
      tooMany: "Too many messages from this connection. Try again later or write to contact@stemaa.com.",
      consent: "Your data is used only to reply to you. Details in the",
      privacyLink: "privacy policy",
    },
  },

  legal: {
    title: "Privacy & Legal",
    hook: "Legal notice and privacy.",
    noticeTitle: "Legal notice",
    notice: [
      {
        heading: "Publisher",
        paragraphs: [
          "STEMAA, SAS with share capital of €1,000",
          "23 rue de Crémone, 13006 Marseille, France",
          "RCS Marseille 994 779 692 · VAT FR 34 994 779 692",
          "Contact: contact@stemaa.com",
        ],
      },
      { heading: "Publication director", paragraphs: ["Augustin Amann, President"] },
      {
        heading: "Host",
        paragraphs: ["Cloudflare, Inc.", "101 Townsend Street, San Francisco, CA 94107, United States", "+1 650 319 8930"],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "The text and logo of this site belong to STEMAA. Reproducing them requires its written consent.",
          "Italiana typeface: Santiago Orozco, under the SIL Open Font License 1.1.",
        ],
      },
    ],
    privacyTitle: "Privacy policy",
    privacyUpdated: "Last updated: December 2026",
    privacy: [
      {
        heading: "Data controller",
        paragraphs: ["STEMAA, 23 rue de Crémone, 13006 Marseille, France. Contact: contact@stemaa.com."],
      },
      {
        heading: "Contact form",
        paragraphs: [
          "When you write to us from the site, we record your name, your email address, your message, the date it was sent and your IP address.",
          "This data is used to reply to you (steps taken at your request before entering into a contract, GDPR Art. 6(1)(b)) and to protect the form against abuse (legitimate interest, Art. 6(1)(f)).",
          "Messages are kept for three years after they are sent, then deleted. The IP address is erased after 30 days.",
        ],
      },
      {
        heading: "Audience measurement",
        paragraphs: [
          "We use PostHog, hosted in the European Union (Frankfurt), in cookieless mode: no cookie or identifier is stored on your device. We measure page views, the referring page, the browser type and the approximate country, to understand how the site is used (legitimate interest). These statistics are kept for at most 25 months.",
        ],
      },
      {
        heading: "Processors",
        items: [
          "Cloudflare, Inc.: site hosting, message database (stored in Western Europe) and Turnstile bot protection. Cloudflare participates in the EU–US Data Privacy Framework and applies the European Commission's standard contractual clauses.",
          "Brevo (Sendinblue SAS, Paris): sends STEMAA an email notification containing your message. Data hosted in the European Union.",
          "PostHog, Inc.: audience measurement, hosted in the European Union.",
        ],
        paragraphs: ["Your data is neither sold nor transferred. Only STEMAA reads your messages."],
      },
      {
        heading: "Cookies and fonts",
        paragraphs: [
          "The site sets no analytics or advertising cookies. Fonts are served by the site itself: no request is sent to a third-party font service.",
        ],
      },
      {
        heading: "Health data",
        paragraphs: ["We do not collect any health data. Please do not send any through the form."],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "You can ask to access, correct or erase your data, to restrict its processing or to receive it in a portable format, and you can object to its processing, by writing to contact@stemaa.com.",
          "You can also lodge a complaint with the CNIL, the French data protection authority (cnil.fr).",
        ],
      },
    ],
  },
};
