import { useRef } from 'react'
import { LuArrowUpRight } from 'react-icons/lu'
import Button from '../components/Button.jsx'
import Link from '../components/Link.jsx'
import Header from '../components/Header.jsx'
import CaseFooter from '../components/CaseFooter.jsx'
import TechnologyNetwork from '../components/TechnologyNetwork.jsx'
import CaseStudyTitleBar from '../components/CaseStudyTitleBar.jsx'
import CaseLayout from '../components/CaseLayout.jsx'
import { sitePath } from '../lib/paths.js'

const image = (name) => sitePath(`media/letterbox-case/${name}`)
const prototype = 'https://www.figma.com/proto/zYbLqhUnLp8py7qdBoLvZ5/LetterBox-Mobile?node-id=2394-15950&viewport=2662%2C1239%2C0.54&t=uRSPBNFL6WediGqP-0&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2394%3A15950&show-proto-sidebar=1'

const features = [
  ['Tracking', 'Updates on the status of incoming packages'],
  ['Notifications', 'Alerts shaped around a person’s preferences'],
  ['Dashboard', 'A quick view of incoming, delivered, and delayed items'],
  ['Digital archive', 'A place to store and organize mail'],
  ['Navigation', 'Clear paths between the inbox, originals, and archive'],
]

const sections = [
  ['Brief', 'context'],
  ['Process', 'process'],
  ['Features', 'features'],
  ['Testing', 'testing'],
  ['Outcome', 'outcome'],
]

function SectionTitle({ title, aside }) {
  return <div className="letterbox-section-title">
    <h2>{title}</h2>
    <p>{aside}</p>
  </div>
}

function ProjectImage({ src, alt, caption, className = '' }) {
  return <figure className={`letterbox-image ${className}`}>
    {className === 'letterbox-image-map' ? <Link href={image(src)} external plain aria-label="Open full-size LetterBox screen map"><img src={image(src)} alt={alt} loading="lazy" /></Link> : <img src={image(src)} alt={alt} loading="lazy" />}
    <figcaption>{caption}</figcaption>
  </figure>
}

export default function LetterBoxCase() {
  const titleRef = useRef(null)
  return <div className="case-study letterbox-case">
    <Header dark />
    <main>
      <section className="case-study-hero case-study-wide letterbox-hero" aria-labelledby="case-title">
        <div className="case-study-intro">
          <p className="case-study-kicker">OneHive GmbH · Mobile UX / UI</p>
          <h1 id="case-title" ref={titleRef}>LetterBox Mobile</h1>
          <CaseStudyTitleBar title="LetterBox Mobile" titleRef={titleRef} />
          <p>A digital way to receive physical letters, follow deliveries, and manage mail from one mobile inbox</p>
          <div className="case-study-hero-actions">
            <Button href={prototype} external>Explore the prototype <LuArrowUpRight aria-hidden="true" /></Button>
            <Button href="https://blaay.framer.website/projects/letterbox" external>Original project <LuArrowUpRight aria-hidden="true" /></Button>
          </div>
        </div>
        <div className="case-study-hero-image"><img src={image('hero.jpg')} alt="LetterBox inbox and a letter detail view shown on mobile screens" /></div>
        <dl className="case-study-facts">
          <div><dt>Client</dt><dd>OneHive GmbH</dd></div>
          <div><dt>My role</dt><dd>UX / UI design and design system</dd></div>
          <div><dt>Platform</dt><dd>Mobile app</dd></div>
          <div><dt>Period listed</dt><dd>2021 — present</dd></div>
        </dl>
      </section>

      <CaseLayout sections={sections}>
      <section className="case-study-section case-study-wide" id="context">
        <SectionTitle number="01" title="Physical mail, organized in a digital inbox" aside="The brief" />
        <div className="letterbox-prose">
          <p>The project set out to make physical letters available in digital form. The design work focused on navigation, visible delivery status, and notifications so people could find and act on their mail with less friction</p>
          <p>The mobile screens bring messages, status details, originals, and the archive into one connected flow</p>
        </div>
      </section>

      <section className="case-study-section case-study-wide" id="process">
        <SectionTitle number="02" title="Start with the path through the inbox" aside="Wireframes to prototype" />
        <div className="letterbox-steps">
          <div><span>01 / Structure</span><h3>Put status inside the inbox flow</h3><p>I mapped navigation, delivery status, and notifications in low-fidelity wireframes before adding visual detail. This kept the first design pass focused on where people find information</p></div>
          <div><span>02 / System</span><h3>Carry the same patterns across screens</h3><p>I developed high-fidelity Figma prototypes from the web app and a new design system, using consistent type, icons, and navigation across the mobile flows</p></div>
        </div>
        <ProjectImage src="process.jpg" alt="LetterBox mobile inbox switching and message list screens" caption="Inbox selection and message scanning in the mobile prototype" />
      </section>

      <section className="case-study-section case-study-wide" id="features">
        <SectionTitle number="03" title="Help people see, sort, and act on mail" aside="Key features" />
        <div className="letterbox-features">
          {features.map(([title, description], index) => <div key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></div>)}
        </div>
        <ProjectImage src="features.jpg" alt="LetterBox bulk archive controls and order-original flow" caption="Bulk actions and the flow for ordering a physical original" />
      </section>

      <TechnologyNetwork slug="letterbox" />

      <section className="case-study-section case-study-wide" id="testing">
        <SectionTitle number="04" title="Testing sharpened three everyday tasks" aside="Usability feedback" />
        <div className="letterbox-testing">
          <div className="letterbox-testing-count"><strong>15</strong><span>participants in the usability test reported on the original project page</span></div>
          <div><p>The original project page reports that feedback led to three prototype refinements:</p><ul><li>Clearer notification settings</li><li>More visible shipment tracking details</li><li>A dashboard easier to scan at a glance</li></ul></div>
        </div>
        <ProjectImage src="result.png" alt="Overview of LetterBox Figma screens and interface flows" caption="The screen map shown in the original project. It documents design coverage, not a measured outcome" className="letterbox-image-map" />
      </section>

      <section className="case-study-section case-study-wide" id="outcome">
        <SectionTitle number="05" title="A prototype ready for the next round of evidence" aside="Outcome" />
        <div className="letterbox-prose"><p>The documented deliverable is a mobile prototype refined after usability feedback. The source does not provide post-launch adoption or task-success measurements, so the effect on real use remains unknown</p></div>
        <div className="case-study-actions"><Button href={prototype} external>Open Figma prototype <LuArrowUpRight aria-hidden="true" /></Button></div>
      </section>
      </CaseLayout>
    </main>
    <CaseFooter />
  </div>
}
