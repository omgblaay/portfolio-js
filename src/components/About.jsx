import Button from './Button.jsx'
import Link from './Link.jsx'
import { experience } from '../data/portfolio.js'
import { sitePath } from '../lib/paths.js'
import { FaDribbble, FaGithub, FaLinkedinIn } from 'react-icons/fa'

const socials = [
  ['LinkedIn', 'https://linkedin.com/in/sovadzn/', FaLinkedinIn],
  ['Dribbble', 'https://dribbble.com/sowaa', FaDribbble],
  ['GitHub', 'https://github.com/omgblaay', FaGithub],
]

export default function About() {
  return (
    <section id="about-me" className="about-section grid-lines">
      <div className="container-shell">
        <div className="about-heading">
          <p className="eyebrow">03 / Who am I?</p>
          <h2>
            A bit about me<span className="period">.</span>
          </h2>
        </div>
        <div className="about-layout">
          <div className="portrait-wrap reveal">
            <img
              src={sitePath("media/portrait.webp")}
              alt="Portrait of Krystian Blaszczyk"
              loading="lazy"
            />
            <span className="portrait-sticker">
              Designer
              <br />× Developer
            </span>
          </div>
          <div className="about-copy">
            <p className="about-name">Krystian Błaszczyk</p>
            <h3>
              I connect thoughtful design with the code that makes it real.
            </h3>
            <p>
              A designer-developer hybrid building premium digital products. I
              work across UX, design systems, Webflow, Framer, and front-end
              development, carrying ideas from early structure to polished
              interfaces.
            </p>
            <div className="language-row">
              <span className="language-item">
                <span className="language-flag" aria-hidden="true">🇵🇱</span>
                Polish <b>Native</b>
              </span>
              <span className="language-item">
                <span className="language-flag" aria-hidden="true">🇬🇧</span>
                English <b>C1/C2</b>
              </span>
              <span className="language-item">
                <span className="language-flag" aria-hidden="true">🇩🇪</span>
                German <b>B2/C1</b>
              </span>
            </div>
            <nav className="about-socials" aria-label="Social profiles">
              {socials.map(([label, href, Icon]) => <Link key={label} href={href} external arrow>
                <Icon aria-hidden="true" /> {label}
              </Link>)}
            </nav>
            <Button href="mailto:krystianblaszczyk05@gmail.com?subject=Hello">
              Get in touch
            </Button>
          </div>
        </div>
        <div className="experience">
          <div className="experience-label">
            <p className="eyebrow">Experience</p>
            <h3>
              Where I’ve
              <br />
              worked.
            </h3>
          </div>
          <div>
            {experience.map((job, i) => (
              <article
                className="experience-row reveal"
                key={`${job.company}-${i}`}
              >
                <div>
                  <p className="experience-company">{job.company}</p>
                  <p>{job.location}</p>
                </div>
                <div>
                  <h4>{job.role}</h4>
                  <p>{job.details}</p>
                </div>
                <span>{job.period}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
