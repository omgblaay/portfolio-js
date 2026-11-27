import { LuArrowUpRight } from 'react-icons/lu'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Button from '../components/Button.jsx'
import CaseStudyMedia from '../components/CaseStudyMedia.jsx'
import TechnologyNetwork from '../components/TechnologyNetwork.jsx'
import { caseStudies } from '../data/caseStudies.js'
import { projects } from '../data/portfolio.js'
import { sitePath } from '../lib/paths.js'

export default function ProjectCase({ slug }) {
  const project = projects.find((item) => item.slug === slug)
  const study = caseStudies[slug]
  if (!project || !study) return null

  return <div className="case-study case-study-draft">
    <Header dark />
    <main>
      <section className="case-study-hero case-study-wide" aria-labelledby="case-title">
        <div className="case-study-intro">
          <p className="case-study-kicker">{project.type} · {project.year}</p>
          <h1 id="case-title">{project.name}</h1>
          <p>{project.description}</p>
          <div className="case-study-hero-actions">
            <Button href={project.externalUrl} external>View project <LuArrowUpRight aria-hidden="true" /></Button>
          </div>
        </div>
        <CaseStudyMedia hero image={study.heroImage} alt={`${project.name} project overview`} prompt="Add the case study cover image." />
        <dl className="case-study-facts">
          <div><dt>Project</dt><dd>{project.name}</dd></div>
          <div><dt>My contribution</dt><dd>{project.contribution}</dd></div>
          <div><dt>Type</dt><dd>{study.status}</dd></div>
          <div><dt>Year</dt><dd>{project.year}</dd></div>
        </dl>
      </section>

      <section className="case-study-section case-study-wide" id="context">
        <div className="case-study-heading"><span className="case-study-number">01</span><h2>The project</h2><p>Context</p></div>
        <div className="case-study-draft-copy">
          <p>{study.context}</p>
          <p className="case-study-draft-prompt">Add the original brief, audience, goal, and constraints.</p>
        </div>
      </section>

      <section className="case-study-section case-study-wide" id="work">
        <div className="case-study-heading"><span className="case-study-number">02</span><h2>My work</h2><p>Decisions and execution</p></div>
        <div className="case-study-draft-copy">
          <p>{study.contribution}</p>
          <p className="case-study-draft-prompt">Add the key decisions, iterations, collaborators, and your exact scope.</p>
        </div>
        <CaseStudyMedia image={study.workImage} alt={`${project.name} project detail`} prompt={study.artifactPrompt} />
      </section>

      <TechnologyNetwork slug={slug} />

      <section className="case-study-section case-study-wide" id="outcome">
        <div className="case-study-heading"><span className="case-study-number">03</span><h2>Outcome</h2><p>Evidence and learning</p></div>
        <div className="case-study-draft-copy">
          <p className="case-study-draft-prompt">Add the delivered state, observed results, and what you learned. Include measurements only when you have a source.</p>
        </div>
      </section>

      <a className="case-study-next case-study-wide" href={`${sitePath()}#selected-work`}><span>Continue exploring</span><strong>Back to selected work</strong><LuArrowUpRight aria-hidden="true" /></a>
    </main>
    <Footer />
  </div>
}
