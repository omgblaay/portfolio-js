import { sitePath } from '../lib/paths.js'

export const projects = [
  {
    name: "Loadoutize",
    year: "2026–present",
    type: "Product design · Development",
    contribution: "Designed and built the product from concept to MVP",
    description:
      "A platform for finding, creating, and sharing game loadouts",
    image: sitePath("media/loadoutize-cover.png"),
    href: sitePath("project/loadoutize/"),
    slug: "loadoutize",
    externalUrl: "https://loadoutize.com/",
    featured: true,
  },
  {
    name: "MeOrHR",
    year: "2026–present",
    type: "Product design · Development",
    contribution: "Designed and built a community job board from idea to live MVP",
    description:
      "A job board that shows what happens after you apply",
    image: sitePath("media/meorhr-cover.jpg"),
    href: sitePath("project/meorhr/"),
    slug: "meorhr",
    externalUrl: "https://meorhr.com/",
  },
  {
    name: "Naidfe Template",
    year: "2026",
    type: "Webflow · GSAP",
    contribution: "Built a Webflow template with GSAP interactions",
    description:
      "An ongoing free Webflow template explored in Client First and Lumos versions",
    image: sitePath("media/naidfe.png"),
    href: sitePath("project/naidfe-template/"),
    slug: "naidfe-template",
    externalUrl: "https://naidfe.webflow.io/",
    externalLabel: "Open live preview",
  },
  {
    name: "Pay-refore Template",
    year: "2026",
    type: "Webflow · Template",
    contribution: "Designed a payment-focused Webflow template",
    description:
      "A Webflow template built for a clear, considered payment experience",
    image: sitePath("media/pay-refore.png"),
    href: sitePath("project/pay-refore-template/"),
    slug: "pay-refore-template",
    externalUrl: "https://blaay.framer.website/projects/wf1",
    externalLabel: "View original project page",
  },
  {
    name: "LetterBox",
    year: "2021–present",
    type: "Product design · Mobile",
    contribution: "Designed the mobile experience and design system for OneHive GmbH",
    description: "Physical letters, organized in a digital inbox",
    image: sitePath("media/letterbox.avif"),
    href: sitePath("project/letterbox/"),
    slug: "letterbox",
    externalUrl: "https://blaay.framer.website/projects/letterbox",
  },
  {
    name: "tap2link",
    year: "2023",
    type: "Product design · Web",
    contribution: "Designed web profiles for sharing contact details",
    description:
      "Custom online profiles that bring contact information into one place",
    image: sitePath("media/tap2link.avif"),
    href: sitePath("project/tap2link/"),
    slug: "tap2link",
    externalUrl: "https://venturelabs.team/de/cases/tap2link",
    externalLabel: "Read the team case study",
  },
  {
    name: "MachineMaster",
    year: "2022",
    type: "Product design · B2B",
    contribution: "Designed a B2B sales tool for the machinery trade",
    description: "A digital sales tool for the machinery trade",
    image: sitePath("media/machinemaster.avif"),
    href: sitePath("project/machinemaster/"),
    slug: "machinemaster",
    externalUrl: "https://venturelabs.team/de/cases/machinemaster",
    externalLabel: "Read the team case study",
  },
];

export const experience = [
  {
    company: "Venture Labs GmbH",
    location: "Düsseldorf, Germany",
    period: "05/2021 — present",
    role: "UI/UX Product Designer + Webflow Developer",
    details:
      "Designed responsive web and mobile interfaces, rebuilt UI kits and design systems, and supported research and usability testing. Also led cross-functional project delivery from 2022 to 2024",
  },
  {
    company: "QNAP Germany GmbH",
    location: "Willich, Germany",
    period: "09/2019 — 04/2021",
    role: "Web & Graphic Designer",
    details:
      "Created responsive landing pages and marketing assets for European markets",
  },
];

export const stacks = [
  [
    "No-code",
    [
      "Webflow",
      "Finsweet Attributes",
      "Finsweet Components",
      "Framer",
      "Client First",
      "Lumos V2",
      "Complex CMS",
    ],
  ],
  [
    "Development",
    [
      "React / TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Vercel",
      "Capacitor",
      "GitHub",
    ],
  ],
  [
    "Design",
    [
      "Figma",
      "Design systems",
      "Atomic Design",
      "Responsive UI",
      "Interactive prototyping",
    ],
  ],
  ["AI workflows", ["Figma AI", "Claude Code", "n8n", "Make.com", "Codex"]],
];
