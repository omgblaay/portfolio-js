import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import LoadoutizeCase from './LoadoutizeCase.jsx'
import HeroParticles from './HeroParticles.jsx'
import WorkTransition from './WorkTransition.jsx'
import Button from './Button.jsx'
import { FaDribbble, FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { LuArrowDown, LuArrowUp, LuArrowUpRight, LuMail, LuMenu, LuX } from 'react-icons/lu'
import '@fontsource-variable/plus-jakarta-sans'
import './styles.css'
import './editorial.css'
import './statement.css'
import './portfolio-layout.css'
import './liquid-glass.css'
import './button.css'
import './icons.css'
import './bencho-nav.css'
import './bencho-work.css'
import './heading-scale.css'

const logo = '/media/logo.svg'
const projects = [
  { name: 'Loadoutize', year: '2026', type: 'Product design · Development', contribution: 'Designed and built the product from concept to MVP.', description: 'A Modern Warfare 4 platform for exploring, creating, and sharing loadouts.', image: '/media/loadoutize-cover.png', href: '/project/loadoutize/', featured: true },
  { name: 'Naidfe Template', year: '2026', type: 'Webflow · GSAP', contribution: 'Built a Webflow template with GSAP interactions.', description: 'An ongoing free Webflow template explored in Client First and Lumos versions.', image: '/media/naidfe.png', href: 'https://naidfe.webflow.io/' },
  { name: 'Pay-refore Template', year: '2026', type: 'Webflow · Template', contribution: 'Designed a payment-focused Webflow template.', description: 'A Webflow template built for a clear, considered payment experience.', image: '/media/pay-refore.png', href: 'https://blaay.framer.website/projects/wf1' },
  { name: 'LetterBox', year: '2025', type: 'UI/UX · Concept', contribution: 'Designed the UI/UX concept for digital mail.', description: 'Receive your physical letters in digital form.', image: '/media/letterbox.avif', href: 'https://blaay.framer.website/projects/letterbox' },
  { name: 'tap2link', year: '2023', type: 'Product design · Web', contribution: 'Designed web profiles for sharing contact details.', description: 'Custom online profiles that bring contact information into one place.', image: '/media/tap2link.avif', href: 'https://venturelabs.team/de/cases/tap2link' },
  { name: 'MachineMaster', year: '2022', type: 'Product design · B2B', contribution: 'Designed a B2B sales tool for the machinery trade.', description: 'A digital sales tool for the machinery trade.', image: '/media/machinemaster.avif', href: 'https://venturelabs.team/de/cases/machinemaster' },
]

const social = [
  ['Dribbble', 'https://dribbble.com/sowaa', FaDribbble],
  ['LinkedIn', 'https://linkedin.com/in/sovadzn/', FaLinkedinIn],
  ['GitHub', 'https://github.com/omgblaay', FaGithub],
]

function Header({ dark = false }) {
  const [open, setOpen] = useState(false)
  const home = !dark
  return <header className={`site-header ${dark ? 'site-header-dark' : ''}`}>
    <div className="header-inner">
      <a href="/" className="brand" aria-label="Krystian Blaszczyk home"><img src={logo} alt="" /></a>
      <nav className={`header-links ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        <a href={home ? '#selected-work' : '/#selected-work'} onClick={() => setOpen(false)}>Works <span className="nav-count">6</span></a>
        <a href={home ? '#tools' : '/#tools'} onClick={() => setOpen(false)}>Tools <span className="nav-count">2</span></a>
        <a href={home ? '#about-me' : '/#about-me'} onClick={() => setOpen(false)}>About me</a>
        <a href={home ? '#tech-stack' : '/#tech-stack'} onClick={() => setOpen(false)}>Tech stack</a>
        <Button href="mailto:krystianblaszczyk05@gmail.com?subject=Portfolio%20enquiry" className="mobile-contact"><LuMail aria-hidden="true" />Get in touch</Button>
      </nav>
      <div className="header-actions"><Button href="mailto:krystianblaszczyk05@gmail.com?subject=Portfolio%20enquiry" className="header-contact"><LuMail aria-hidden="true" />Get in touch</Button><Button className="menu-toggle" indicator={false} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}{open ? 'Close' : 'Menu'}</Button></div>
    </div>
  </header>
}

function Footer({ dark = true }) { return <footer className={`footer ${dark ? 'footer-dark' : ''}`}><div className="container-shell footer-main"><div><p className="eyebrow">Have a project in mind?</p><h2>Let’s make it<br /><span>work beautifully.</span></h2><Button href="mailto:krystianblaszczyk05@gmail.com?subject=Let%27s%20work%20together"><LuMail aria-hidden="true" />Get in touch</Button></div><div className="footer-side"><p>Design × Development</p><p>A designer-developer hybrid building premium digital products with advanced Figma systems and custom front-end experiences.</p><div className="footer-socials">{social.map(([name, href, Icon]) => <a key={name} href={href} target="_blank" rel="noopener noreferrer"><Icon aria-hidden="true" />{name}<LuArrowUpRight aria-hidden="true" /></a>)}</div></div></div><div className="container-shell footer-bottom"><span>© {new Date().getFullYear()} Krystian Blaszczyk</span><span>Designed and built with React + Tailwind CSS</span><a href="/#hero">Back to top <LuArrowUp aria-hidden="true" /></a></div></footer> }

function HomeHero() {
  return <section id="hero" className="home-hero">
    <div className="container-shell hero-content">
      <div className="hero-topline">
        <p className="hero-intro">Design + development <span>/ portfolio</span></p>
        <span className="availability"><i /> Available for selected projects</span>
      </div>
      <div className="hero-headline">
        <HeroParticles />
        <div className="hero-title-block"><div className="hero-identity"><strong>Krystian Błaszczyk</strong><span>Independent / 2027</span></div><h1>AI-native product<br />designer & developer.</h1></div>
        <div className="hero-note"><span>UX / Product / Front-end</span><p>I turn complex ideas into clear product interfaces, then build them for the web.</p><a href="#about-me">More about me <LuArrowUpRight aria-hidden="true" /></a><div className="hero-social-links"><Button href="https://linkedin.com/in/sovadzn/" external><FaLinkedinIn aria-hidden="true" />LinkedIn</Button><Button href="https://dribbble.com/sowaa" external><FaDribbble aria-hidden="true" />Dribbble</Button></div></div>
      </div>
      <a className="hero-feature" href="/project/loadoutize/" aria-label="View Loadoutize case study">
        <div className="hero-feature-copy"><span>Featured project / 01</span><strong>Loadoutize</strong><p>From product concept to a working platform for the Modern Warfare community.</p><Button as="span" className="hero-feature-button">Explore case study <LuArrowUpRight aria-hidden="true" /></Button></div>
        <div className="hero-feature-image"><img src="/media/loadoutize-cover.png" alt="Loadoutize product on desktop and mobile" fetchPriority="high" /></div>
      </a>
      <div className="hero-bottomline"><span>Selected work, 2022—2026</span><a href="#selected-work">All projects <LuArrowDown aria-hidden="true" /></a></div>
    </div>
  </section>
}

function Work() {
  return <section id="selected-work" className="work-section">
    <div className="container-shell section-heading"><div><p className="eyebrow">01 / Selected work</p><h2>Selected<br />work<span className="heading-count">06</span></h2></div><p>Digital products, systems, and experiences built across design and development.</p></div>
    <div className="container-shell work-grid">{projects.map((project, index) => <article className={`work-card reveal ${project.featured ? 'work-card-featured' : ''}`} key={project.name}>
      <a href={project.href} className="work-card-link" target={project.href.startsWith('http') ? '_blank' : undefined} rel={project.href.startsWith('http') ? 'noopener noreferrer' : undefined} aria-label={`View ${project.name}`}>
        <div className="work-meta">
          <div className="work-meta-head"><strong className="work-project-name">{project.name}</strong><div className="work-tags">{project.type.split(' · ').map(tag => <span key={tag}>{tag}</span>)}</div><span className="work-year">{project.year}</span></div>
          <div className="work-meta-content"><span className="work-index">Project {String(index + 1).padStart(2, '0')} / 06</span><h3>{project.contribution}</h3><p className="work-description">{project.description}</p><span className="work-text-link">{project.href.startsWith('http') ? 'View project' : 'Read the case study'} <LuArrowUpRight aria-hidden="true" /></span></div>
        </div>
        <div className="work-image"><img src={project.image} alt={`${project.name} project preview`} loading={index > 1 ? 'lazy' : 'eager'} /><span className="work-card-launch" aria-hidden="true"><LuArrowUpRight /></span></div>
      </a>
    </article>)}</div>
  </section>
}

function Tools() { return <section id="tools" className="tools-section grid-lines"><div className="container-shell section-heading"><div><p className="eyebrow">02 / Tools I made</p><h2>Tools<span className="heading-count">02</span></h2></div><p>Small products that help designers move from repetitive work to better decisions.</p></div><div className="container-shell tool-grid"><a className="tool-card reveal" href="https://www.figma.com/community/plugin/1396983967915872088/tokenify-replace-colors-with-tokens" target="_blank" rel="noopener noreferrer"><img src="/media/tokenify.avif" alt="Tokenify icon" /><div><p className="eyebrow">Figma plugin</p><h3>Tokenify</h3><p>Replace colors with tokens and manage variables in Figma. Used by more than 3,000 designers.</p></div><span className="tool-arrow"><LuArrowUpRight aria-hidden="true" /></span></a><a className="tool-card reveal" href="https://colors4ui.com/" target="_blank" rel="noopener noreferrer"><img src="/media/colors4ui.avif" alt="Colors4UI icon" /><div><p className="eyebrow">Web app</p><h3>Colors4UI</h3><p>Generate color palettes for interface design.</p></div><span className="tool-arrow"><LuArrowUpRight aria-hidden="true" /></span></a></div></section> }

const experience = [
  { company: 'Venture Labs GmbH', location: 'Düsseldorf, Germany', period: '05/2021 — present', role: 'UI/UX Product Designer + Webflow Developer', details: 'Designed and implemented responsive web and mobile interfaces, rebuilt UI kits and design systems, improved Figma handoff, and supported UX research and usability testing.' },
  { company: 'Venture Labs GmbH', location: 'Düsseldorf, Germany', period: '2022 — 2024', role: 'Project Manager', details: 'Led cross-functional teams and coordinated timelines and deliverables across SaaS and web projects.' },
  { company: 'QNAP Germany GmbH', location: 'Willich, Germany', period: '09/2019 — 04/2021', role: 'Web & Graphic Designer', details: 'Created responsive landing pages and marketing assets for European markets.' },
  { company: 'RST Software', location: 'Świdnica, Poland', period: 'Internship', role: 'Graphic & Mobile Designer', details: 'Supported Android and desktop app design work.' },
]

function About() { return <section id="about-me" className="about-section grid-lines"><div className="container-shell"><div className="about-heading"><p className="eyebrow">03 / Who am I?</p><h2>About me<span className="period">.</span></h2></div><div className="about-layout"><div className="portrait-wrap reveal"><img src="/media/portrait.webp" alt="Portrait of Krystian Blaszczyk" loading="lazy" /><span className="portrait-sticker">Designer<br />× Developer</span></div><div className="about-copy"><p className="about-name">Krystian Błaszczyk</p><h3>I connect thoughtful design with the code that makes it real.</h3><p>A designer-developer hybrid building premium digital products. I work across UX, design systems, Webflow, Framer, and front-end development, carrying ideas from early structure to polished interfaces.</p><div className="language-row"><span>Polish <b>Native</b></span><span>English <b>C1/C2</b></span><span>German <b>B2/C1</b></span></div><Button href="mailto:krystianblaszczyk05@gmail.com?subject=Hello">Get in touch</Button></div></div><div className="experience"><div className="experience-label"><p className="eyebrow">Experience</p><h3>Where I’ve<br />worked.</h3></div><div>{experience.map((job, i) => <article className="experience-row reveal" key={`${job.company}-${i}`}><div><p className="experience-company">{job.company}</p><p>{job.location}</p></div><div><h4>{job.role}</h4><p>{job.details}</p></div><span>{job.period}</span></article>)}</div></div></div></section> }

const stacks = [
  ['No-code', ['Webflow', 'Finsweet Attributes', 'Finsweet Components', 'Framer', 'Client First', 'Lumos V2', 'Complex CMS']],
  ['Development', ['React / TypeScript', 'Tailwind CSS', 'Supabase', 'Vercel', 'Capacitor', 'GitHub']],
  ['Design', ['Figma', 'Design systems', 'Atomic Design', 'Responsive UI', 'Interactive prototyping']],
  ['AI workflows', ['Figma AI', 'Claude Code', 'n8n', 'Make.com', 'Codex']],
]
function Stack() { return <section id="tech-stack" className="stack-section dark-section grid-lines"><div className="container-shell section-heading"><div><p className="eyebrow">04 / How I work</p><h2>Tech stack<span className="period">.</span></h2></div><p>Choosing the right tools for a clear, maintainable result.</p></div><div className="container-shell stack-grid">{stacks.map(([title, items], i) => <div className="stack-card reveal" key={title}><span className="stack-index">0{i + 1}</span><h3>{title}</h3><div className="stack-tags">{items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div></section> }

function Home() { return <><Header /><main><HomeHero /><WorkTransition /><Work /><Tools /><About /><Stack /></main><Footer /></> }

function App() {
  const page = location.pathname.startsWith('/project/loadoutize') || location.pathname.startsWith('/project/ldtize') ? <LoadoutizeCase Header={Header} Footer={Footer} /> : <Home />
  return <>{page}<div className="bottom-progressive-blur" aria-hidden="true"><span /><span /><span /><span /></div></>
}

createRoot(document.getElementById('root')).render(<App />)
