import { useRef } from 'react'
import { LuArrowUpRight } from 'react-icons/lu'
import Button from '../components/Button.jsx'
import Header from '../components/Header.jsx'
import CaseFooter from '../components/CaseFooter.jsx'
import TechnologyNetwork from '../components/TechnologyNetwork.jsx'
import CaseStudyTitleBar from '../components/CaseStudyTitleBar.jsx'
import CaseLayout from '../components/CaseLayout.jsx'
import { sitePath } from '../lib/paths.js'

const image = (name) => sitePath(`media/meorhr-case/${name}`)
const liveUrl = 'https://meorhr.com/'
const repoUrl = 'https://github.com/omgblaay/MeOrHR'

// Each rule answers one way a community statistic could mislead a candidate.
const signalRules = [
  ['Count applications, not clicks', 'Opening a job link is not applying. The public pipeline starts from applications people confirm themselves: confirmed applications → replies → interview invitations'],
  ['Wait 30 days before calling it silence', 'An application sent last week has not been ignored yet. Only applications older than 30 days count towards “no reply after 30 days”'],
  ['Keep job offers out of public stats', 'Offers are rare and easy to under-report, so a public offer rate would look precise without being reliable. “Offer” stays a private tracker stage'],
  ['Label a hint as a hint', 'Listings online for 45+ days get a “might be a talent pool” caution, shown apart from community reports. Each user can mark an offer as talent-pool only or gone once'],
]

const privacyRules = [
  ['Private timeline', 'Status changes, follow-ups, interviews and notes stay in the user’s browser'],
  ['Minimal shared record', 'Only the current stage, application date and country sync to Supabase, behind row-level security'],
  ['Aggregate geography', 'Applicant countries appear only as anonymous totals per offer, never linked to a profile'],
]

const sections = [
  ['Problem', 'problem'],
  ['Decisions', 'signals'],
  ['Data model', 'sources'],
  ['Tracker', 'tracker'],
  ['Scope', 'scope'],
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
    <img src={image(src)} alt={alt} loading="lazy" />
    <figcaption>{caption}</figcaption>
  </figure>
}

export default function MeOrHRCase() {
  const titleRef = useRef(null)
  return <div className="case-study letterbox-case meorhr-case">
    <Header dark />
    <main>
      <section className="case-study-hero case-study-wide letterbox-hero" aria-labelledby="case-title">
        <div className="case-study-intro">
          <p className="case-study-kicker">Own product · Product design & development · 2026–present</p>
          <h1 id="case-title" ref={titleRef}>MeOrHR</h1>
          <CaseStudyTitleBar title="MeOrHR" titleRef={titleRef} />
          <p>A community job board that shows what happens after you apply, so candidates can tell whether silence is about them or about the company</p>
          <div className="case-study-hero-actions">
            <Button href={liveUrl} external>Open meorhr.com <LuArrowUpRight aria-hidden="true" /></Button>
            <Button href={repoUrl} external>View the code <LuArrowUpRight aria-hidden="true" /></Button>
          </div>
        </div>
        <div className="case-study-hero-image"><img src={image('hero.jpg')} alt="MeOrHR homepage: a community job board that shows what happens after you apply" /></div>
        <dl className="case-study-facts">
          <div><dt>Project</dt><dd>Own product, live MVP</dd></div>
          <div><dt>My role</dt><dd>Idea, UX / UI, frontend and Supabase data model</dd></div>
          <div><dt>Team</dt><dd>Solo</dd></div>
          <div><dt>Build</dt><dd>MVP in six days, September 2026</dd></div>
        </dl>
      </section>

      <CaseLayout sections={sections}>
      <section className="case-study-section case-study-wide" id="problem">
        <SectionTitle title="After applying, silence teaches nothing" aside="The problem" />
        <div className="letterbox-prose">
          <p>When an application gets no answer, a candidate cannot tell whether the CV missed the mark or the company rarely replies to anyone. Each person sees only their own case, so they cannot compare it with anyone else’s</p>
          <p>Job boards show the offer but not what happened to the people who applied. MeOrHR adds that missing layer: candidates share offers, log what happened after they applied, and see anonymous totals for each role. The name is the question the product tries to answer</p>
          <p>The idea came from my own job search, which I also document in my YouTube series “Ja vs HR”</p>
        </div>
      </section>

      <section className="case-study-section case-study-wide" id="signals">
        <SectionTitle title="A hiring signal is only useful if it cannot mislead" aside="Key decisions" />
        <div className="letterbox-prose">
          <p>A single “response rate” looks simple but hides a lot: clicks counted as applications, fresh applications counted as ignored, one rare offer swinging the result. I wrote one rule for each of those risks and built the data model around them</p>
        </div>
        <div className="letterbox-features">
          {signalRules.map(([title, description], index) => <div key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></div>)}
        </div>
        <ProjectImage src="offer.jpg" alt="MeOrHR offer page with tabs, a talent-pool warning and the applicant activity breakdown" caption="Offer page with the applicant-activity breakdown. The numbers on this listing are seeded example data, not real applicants" />
      </section>

      <section className="case-study-section case-study-wide" id="sources">
        <SectionTitle title="One role, many sources" aside="Data model" />
        <div className="letterbox-steps">
          <div><span>01 / Duplicates</span><h3>Same role, one record</h3><p>The same role is often posted on LinkedIn, Just Join IT and a company careers page. Separate copies would split the community data into small, less useful samples. MeOrHR stores one offer with a list of its sources and rejects a source URL that already exists</p></div>
          <div><span>02 / Contribution</span><h3>Any signed-in user can add an offer</h3><p>The form records role, company, work model, salary, tags, hiring regions and the original source. Each listing records its publisher, and publishers can edit only their own offers</p></div>
        </div>
        <ProjectImage src="explore.jpg" alt="MeOrHR Explore page with search, level and country filters, category selector and job cards with response rates" caption="Explore page: filters for role, level, country and category, with applicant counts and response rate on every card" />
      </section>

      <section className="case-study-section case-study-wide" id="tracker">
        <SectionTitle title="A private tracker gives people a reason to report" aside="Contribution loop" />
        <div className="letterbox-prose">
          <p>Asking strangers to report their hiring outcomes for others is a weak incentive. So I made reporting a side effect of something useful to the candidate: a private application tracker with stages from Saved to Offer, a dated activity timeline and a Kanban board. A tracker update can also feed the anonymous statistics for that offer</p>
        </div>
        <div className="letterbox-features">
          {privacyRules.map(([title, description], index) => <div key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></div>)}
        </div>
        <ProjectImage src="offer-mobile.jpg" alt="MeOrHR offer page on a mobile screen" caption="The offer page on mobile. Job cards, modals and drawers were designed for small screens from the first iteration" className="meorhr-image-mobile" />
      </section>

      <TechnologyNetwork slug="meorhr" />

      <section className="case-study-section case-study-wide" id="scope">
        <SectionTitle title="Scope: ship the core loop, mark the rest as prototype" aside="Constraints" />
        <div className="letterbox-prose">
          <p>I designed and built the MVP alone, from the first commit on 24 September to Open Graph tags and Hotjar on 29 September 2026. To fit that time, I kept some parts as working prototypes and say so in the product: offer comments are sample data stored only for the current browser session, and the detailed tracker timeline is not yet synced between devices</p>
        </div>
      </section>

      <section className="case-study-section case-study-wide" id="outcome">
        <SectionTitle title="Live, but the main assumption is still untested" aside="Outcome" />
        <div className="letterbox-prose">
          <p>MeOrHR is live at meorhr.com with sign-up, offer submission, the tracker and the public statistics. In December 2026 the Explore page lists 16 offers, including seeded examples. The real offers do not yet have any confirmed applications</p>
          <p>The project shows that the product and its data rules work. It does not yet show that candidates will log outcomes for each other, which is the assumption the whole idea depends on. Hotjar runs only with consent and is there to find out where people drop off before they contribute</p>
          <p>Building first meant the data rules were in place before any real data arrived, but it also meant I tested the riskiest step last. Next time I would first check whether candidates will log outcomes at all, for example with a simple form shared in job-hunting groups, before building the Kanban board and profile settings. The idea also started from my own job search, so the next decisions should come from other candidates’ feedback, not only from my experience</p>
          <p>Next steps: store tracker timelines in Supabase, move comments to shared storage, and add offer history plus side-by-side comparison of two or three roles</p>
        </div>
        <div className="case-study-actions"><Button href={liveUrl} external>Open meorhr.com <LuArrowUpRight aria-hidden="true" /></Button></div>
      </section>
      </CaseLayout>
    </main>
    <CaseFooter />
  </div>
}
