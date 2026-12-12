import { LuArrowUpRight } from 'react-icons/lu'
import { projects } from '../data/portfolio.js'
import { sitePath } from '../lib/paths.js'
import Link, { LinkText } from './Link.jsx'
import OwlIdea from './OwlIdea.jsx'

export default function Work() {
  return (
    <section id="selected-work" className="work-section">
      <div className="container-shell section-heading">
        <div>
          <p className="eyebrow">01 / Selected work</p>
          <h2>
            Selected work<span className="heading-count">06</span>
          </h2>
          <OwlIdea />
        </div>
        <p>
          Digital products, systems, and experiences built across design and
          development
        </p>
      </div>
      <div className="container-shell work-grid">
        {projects.map((project, index) => (
          <article
            className={`work-card reveal ${project.featured ? "work-card-featured" : ""}`}
            key={project.name}
          >
            <Link
              href={project.href}
              className="work-card-link"
              external={project.href.startsWith("http")}
              plain
              aria-label={`View ${project.name}`}
            >
              <div className="work-meta">
                <div className="work-meta-head">
                  <div className="work-tags">
                    {project.type.split(" · ").map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <span className="work-year">{project.year}</span>
                </div>
                <div className="work-meta-content">
                  {project.slug === 'loadoutize'
                    ? <img className="loadoutize-logo work-project-logo" src={sitePath('media/loadoutize-logo.png')} alt="" aria-hidden="true" />
                    : <strong className="work-project-name">{project.name}</strong>}
                  <h3>{project.contribution}</h3>
                  <p className="work-description">{project.description}</p>
                  <LinkText className="work-text-link">
                    {project.href.startsWith("http")
                      ? "View project"
                      : ['loadoutize', 'letterbox'].includes(project.slug) ? "Read the case study" : "Read the project summary"}{" "}
                    <LuArrowUpRight aria-hidden="true" />
                  </LinkText>
                </div>
              </div>
              <div className="work-image">
                <img
                  src={project.image}
                  alt={`${project.name} project preview`}
                  loading={index > 1 ? "lazy" : "eager"}
                />
                <span className="work-card-launch" aria-hidden="true">
                  <LuArrowUpRight />
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
