import { useRef } from "react";
import { LuArrowUpRight } from "react-icons/lu";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import Button from "../components/Button.jsx";
import Link from "../components/Link.jsx";
import CaseStudyMedia from "../components/CaseStudyMedia.jsx";
import TechnologyNetwork from "../components/TechnologyNetwork.jsx";
import CaseStudyTitleBar from "../components/CaseStudyTitleBar.jsx";
import { caseStudies } from "../data/caseStudies.js";
import { projects } from "../data/portfolio.js";
import { sitePath } from "../lib/paths.js";

export default function ProjectCase({ slug }) {
  const project = projects.find((item) => item.slug === slug);
  const study = caseStudies[slug];
  const titleRef = useRef(null);
  if (!project || !study) return null;

  return (
    <div className="case-study case-study-draft">
      <Header dark />
      <main>
        <section
          className="case-study-hero case-study-wide"
          aria-labelledby="case-title"
        >
          <div className="case-study-intro">
            <p className="case-study-kicker">
              Project summary · {project.type} · {project.year}
            </p>
            <h1 id="case-title" ref={titleRef}>
              {project.name}
            </h1>
            <CaseStudyTitleBar title={project.name} titleRef={titleRef} />
            <p>{project.contribution}</p>
            <div className="case-study-hero-actions">
              <Button href={project.externalUrl} external>
                {project.externalLabel || "View project"}{" "}
                <LuArrowUpRight aria-hidden="true" />
              </Button>
            </div>
          </div>
          <CaseStudyMedia
            hero
            image={study.heroImage}
            alt={`${project.name} project preview`}
          />
          <dl className="case-study-facts">
            <div>
              <dt>Project</dt>
              <dd>{project.name}</dd>
            </div>
            <div>
              <dt>My contribution</dt>
              <dd>{project.contribution}</dd>
            </div>
            <div>
              <dt>Type</dt>
              <dd>{study.status}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{project.year}</dd>
            </div>
          </dl>
        </section>

        <section className="case-study-section case-study-wide" id="context">
          <div className="case-study-heading">
            <h2>{study.contextTitle}</h2>
            <p>Project context</p>
          </div>
          <div className="case-study-draft-copy">
            {study.context.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="case-study-section case-study-wide" id="work">
          <div className="case-study-heading">
            <h2>{study.workTitle}</h2>
            <p>My role and team scope</p>
          </div>
          <div className="case-study-draft-copy">
            {study.work.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <TechnologyNetwork slug={slug} />

        <section className="case-study-section case-study-wide" id="outcome">
          <div className="case-study-heading">
            <h2>{study.outcomeTitle}</h2>
            <p>Result and evidence</p>
          </div>
          <div className="case-study-draft-copy">
            {study.outcome.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <Link
          className="case-study-next case-study-wide"
          href={`${sitePath()}#selected-work`}
          plain
        >
          <span>Continue exploring</span>
          <strong>Back to selected work</strong>
          <LuArrowUpRight aria-hidden="true" />
        </Link>
      </main>
      <Footer />
    </div>
  );
}
