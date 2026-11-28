import { sitePath } from '../lib/paths.js'

export const caseStudies = {
  'naidfe-template': {
    status: 'Concept Webflow template · In progress',
    heroImage: sitePath('media/naidfe.png'),
    contextTitle: 'Four services needed one clear path through the page',
    context: [
      'Naidfe is a concept Webflow template for an independent design studio. The demo groups brand identity, product experience, campaigns, and digital support into four service areas',
      'The content had to make those services easy to scan while giving prospective clients a route from the offer to work examples and contact',
    ],
    workTitle: 'I built a numbered service structure with repeated contact routes',
    work: [
      'I built the template in Webflow and added GSAP interactions. Numbered service sections give the long page a visible sequence; contact links appear after the offer and again after project examples',
      'I am exploring the structure in Client First and Lumos versions. Figures and client claims in the demo are sample content, not results of this template',
    ],
    outcomeTitle: 'The preview can be explored; release is still open',
    outcome: [
      'The linked site is a browsable studio website preview. The template is still in progress; a marketplace release and performance results are not documented',
    ],
  },
  'pay-refore-template': {
    status: 'Webflow template · In development',
    heroImage: sitePath('media/pay-refore.png'),
    contextTitle: 'A finance template had to explain an unfamiliar offer quickly',
    context: [
      'Pay-refore is a Webflow template concept for a banking or payments product. The page has to explain the offer, account setup, features, pricing, and support without relying on a real bank’s product details',
      'The project brief called for a modular, responsive page that another team could adapt in Webflow',
    ],
    workTitle: 'I arranged the offer into reusable page sections',
    work: [
      'I designed the page structure in Figma and Webflow. The sequence moves from the offer to setup, features, pricing, and support; the sections are intended to be reused for different finance products',
      'The project also calls for CMS-ready listings and mobile layouts. Quotes, prices, and product promises in the demo are illustrative template content, not verified customer evidence',
    ],
    outcomeTitle: 'The template remains a prototype, not a released product',
    outcome: [
      'The original project page describes a planned Webflow Marketplace release. A release or measured business outcome is not documented here',
    ],
  },
  tap2link: {
    status: 'Digital product · Team project',
    heroImage: sitePath('media/tap2link.avif'),
    contextTitle: 'One profile had to work through a tap or a link',
    context: [
      'Tap2Link combines online profiles with NFC cards. People can share the same contact destination by tapping a card or sending a URL',
      'Venture Labs rebuilt the wider platform for events, services, and teams. Its published case describes competing stakeholder priorities, legacy technical debt, and a tight delivery schedule',
    ],
    workTitle: 'My contribution was the web profile interface',
    work: [
      'I designed the web profiles for sharing contact details. The interface had to keep identity, contact options, and links readable after either an NFC tap or a direct visit',
      'The new design system, React and TypeScript architecture, and delivery process were team work described by Venture Labs; I do not claim those as my individual contribution',
    ],
    outcomeTitle: 'The product launched; the published metrics are team results',
    outcome: [
      'Venture Labs reports 300% more app installs, a five-second NFC profile upload, and 60% higher conversion on trade-show meeting bookings. The source does not give a measurement period or baseline, and it does not isolate the impact of the profile design',
    ],
  },
  machinemaster: {
    status: 'B2B product · Team project',
    heroImage: sitePath('media/machinemaster.avif'),
    contextTitle: 'Field sales needed faster access to product knowledge',
    context: [
      'MachineMaster is a sales tool for agricultural machinery dealers and field representatives. Venture Labs describes large catalogs and technical specifications that were difficult to use during customer visits',
      'The team aimed to help representatives find suitable configurations during a conversation and reduce the effort of onboarding new staff',
    ],
    workTitle: 'My contribution was the product interface design',
    work: [
      'I worked on the interface for a sales tool used during field conversations. Product guidance and configurations had to be available while a representative was speaking with a customer',
      'Venture Labs describes the wider team solution as a mobile-first advisor with natural-language search and existing product data. The team tested with sales representatives and rolled out an MVP in 12 weeks',
    ],
    outcomeTitle: 'The team rolled out an MVP; impact cannot be assigned to one screen',
    outcome: [
      'Venture Labs reports 230% more user interactions, a 10% sales increase, and 5/5 customer reviews. Its case page does not give the period, sample, or baseline for those figures, and it does not isolate the impact of my interface work',
    ],
  },
}
