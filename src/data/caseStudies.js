import { sitePath } from '../lib/paths.js'

export const caseStudies = {
  'naidfe-template': {
    status: 'Webflow template · In progress',
    heroImage: sitePath('media/naidfe.png'),
    contextTitle: 'A studio site built around clarity and direction.',
    context: [
      'Naidfe is a concept website for an independent design studio. The live preview presents brand identity, product experience, campaigns, and ongoing digital support as four connected services.',
      'The page moves from a direct opening statement into the studio approach, services, selected work, and a contact invitation. This gives prospective clients a path from understanding the offer to starting a conversation.',
    ],
    workTitle: 'Make a content-rich page feel easy to navigate.',
    work: [
      'I built the Webflow template with GSAP interactions. The structure uses numbered service sections, repeated contact routes, and clear transitions between the studio story and project examples.',
      'The template is being explored in Client First and Lumos versions. Figures and client claims shown in the demo are sample website content, not results of this template project.',
    ],
    outcomeTitle: 'A working preview with the template still in progress.',
    outcome: [
      'The linked site is a browsable studio website preview. The portfolio currently lists the template as ongoing; no marketplace release or performance results are documented.',
    ],
  },
  'pay-refore-template': {
    status: 'Webflow template · In development',
    heroImage: sitePath('media/pay-refore.png'),
    contextTitle: 'A finance template that explains its offer quickly.',
    context: [
      'Pay-refore is a Webflow website template for a banking or payments product. Its live preview leads with a simple value proposition, then explains account setup, product features, pricing, articles, and frequently asked questions.',
      'The original project page describes a modular, responsive template that people can customize in Webflow. It also identifies strong typography, a clear hierarchy, and reusable components as design goals.',
    ],
    workTitle: 'Turn a broad product story into reusable sections.',
    work: [
      'I designed the template and its page structure in Figma and Webflow. The preview groups key messages into a short onboarding sequence, feature blocks, social proof, pricing, and support content so the site can be adapted to different finance products.',
      'The original project page also calls for CMS-ready listing and detail structures and layouts that work across mobile breakpoints. The quotes, prices, and product promises in the preview are template content, not verified customer evidence.',
    ],
    outcomeTitle: 'A live prototype, with release still pending.',
    outcome: [
      'The original project page says the template is in its final development stage and targets a commercial release on the Webflow Marketplace. The linked Webflow preview is available to explore; a marketplace launch or measured business outcome is not documented.',
    ],
  },
  tap2link: {
    status: 'Digital product · Team project',
    heroImage: sitePath('media/tap2link.avif'),
    contextTitle: 'More than a digital business card.',
    context: [
      'Tap2Link combines customizable online profiles with NFC-powered cards, so contact details can be shared by tapping a card or sending a profile link. The Venture Labs case page describes the broader product as a platform for events, services, and teams.',
      'Venture Labs says an older platform could no longer meet growing user demands. The rebuild had to handle many requirements, different stakeholder priorities, legacy technical debt, and a tight schedule.',
    ],
    workTitle: 'Give profile sharing a consistent interface.',
    work: [
      'My portfolio contribution was the design of web profiles for sharing contact details. The profile needed to make personal information and links easy to scan and pass on across the NFC and URL routes.',
      'The Venture Labs team describes a wider rebuild: a new design system, modular React and TypeScript architecture, weekly reviews, and iterative prioritization. Those development and delivery decisions were team work, rather than my individual design claim.',
    ],
    outcomeTitle: 'A launched product with team-reported results.',
    outcome: [
      'The Venture Labs case page reports 300% more app installs after launch, a five-second NFC profile upload, and 60% higher conversion on trade-show meeting bookings. The source does not state the measurement period or baseline for the percentage changes, so these are presented as team-reported figures.',
    ],
  },
  machinemaster: {
    status: 'B2B product · Team project',
    heroImage: sitePath('media/machinemaster.avif'),
    contextTitle: 'Product knowledge for sales conversations in the field.',
    context: [
      'MachineMaster is a sales tool for agricultural machinery dealers and field representatives. Venture Labs describes a problem of large product catalogs and technical specifications that were hard to recall during customer visits.',
      'The team needed to help representatives find suitable machine configurations quickly and reduce the effort of bringing new staff up to speed.',
    ],
    workTitle: 'Support the moment a representative needs an answer.',
    work: [
      'My portfolio contribution was the design of the B2B sales tool. The interface had to serve people working in the field, where product guidance and access to configurations matter during a live conversation.',
      'The Venture Labs case page describes the team solution as a mobile-first product advisor with natural-language search and existing product data. It says the team iterated with a real sales team as test users and reached an MVP rollout in 12 weeks.',
    ],
    outcomeTitle: 'An MVP with reported commercial signals.',
    outcome: [
      'Venture Labs reports 230% more user interactions, a 10% sales increase, and 5/5 customer reviews. Its case page does not give the period, sample, or comparison baseline for those figures, so they are attributed to the team source rather than to my individual design work.',
    ],
  },
}
