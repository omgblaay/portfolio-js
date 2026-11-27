import { LuArrowUpRight } from 'react-icons/lu'
import Button from './Button.jsx'
import Link from './Link.jsx'
import { sitePath } from '../lib/paths.js'

const mySkills = [
  {
    name: 'UX case study',
    description: 'Turn project notes and research into a clear portfolio story.',
  },
  {
    name: 'CV skill',
    description: 'Create and refine a CV from real experience and project work.',
  },
]

const favoriteSkills = [
  {
    name: 'Claude Liquid Glass',
  },
  {
    name: 'Frontend Design',
    description: 'Build distinctive, production-ready interfaces.',
    category: 'UI / UX',
    href: 'https://www.skills.sh/anthropics/skills/frontend-design',
  },
  {
    name: 'UI/UX Pro Max',
    description: 'Explore interface patterns, palettes, typography, and UX guidance.',
    category: 'UI / UX',
    href: 'https://www.skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max',
  },
  {
    name: 'Web Design Guidelines',
    description: 'Review interfaces for accessibility and usability issues.',
    category: 'UI / UX',
    href: 'https://www.skills.sh/vercel-labs/agent-skills/web-design-guidelines',
  },
  {
    name: 'Usability Test Plan',
    description: 'Plan structured tests for designs and prototypes.',
    category: 'User testing',
    href: 'https://www.skills.sh/owl-listener/designer-skills/usability-test-plan',
  },
  {
    name: 'Interview Script',
    description: 'Prepare open-ended questions for user interviews.',
    category: 'User research',
    href: 'https://www.skills.sh/owl-listener/designer-skills/interview-script',
  },
]

function SkillLink({ name, description, category, href }) {
  const placeholder = !href
  return (
    <Link
      href={href || '#'}
      plain
      external={!placeholder}
      {...(placeholder
        ? { 'aria-disabled': true, onClick: (event) => event.preventDefault() }
        : {})}
    >
      <span>
        <span className="skill-links__category">{category || 'My skill'}{placeholder ? ' · Link coming soon' : ''}</span>
        <strong>{name}</strong>
        <small>{description}</small>
      </span>
      <LuArrowUpRight aria-hidden="true" />
    </Link>
  )
}

export default function Tools() {
  return (
    <section id="tools" className="tools-section grid-lines">
      <div className="container-shell section-heading">
        <div>
          <p className="eyebrow">02 / Tools I made</p>
          <h2>
            Things I’ve built<span className="heading-count">02</span>
          </h2>
        </div>
        <p>
          Small products that help designers move from repetitive work to better
          decisions.
        </p>
      </div>
      <div className="container-shell tool-grid">
        <article className="tool-card reveal">
          <div className="tool-card-media">
            <img src={sitePath("media/tokenify.avif")} alt="" loading="lazy" />
          </div>
          <div className="tool-card-body">
            <div className="tool-card-meta"><span>Figma plugin</span><span>01 / 02</span></div>
            <div className="tool-card-content">
              <h3>Tokenify</h3>
              <p>Replace colors with tokens and manage variables in Figma. Used by more than 3,000 designers.</p>
              <Button href="https://www.figma.com/community/plugin/1396983967915872088/tokenify-replace-colors-with-tokens" external>
                Explore Tokenify <LuArrowUpRight aria-hidden="true" />
              </Button>
            </div>
          </div>
        </article>
        <article className="tool-card reveal">
          <div className="tool-card-media">
            <img src={sitePath("media/colors4ui.avif")} alt="" loading="lazy" />
          </div>
          <div className="tool-card-body">
            <div className="tool-card-meta"><span>Web app</span><span>02 / 02</span></div>
            <div className="tool-card-content">
              <h3>Colors4UI</h3>
              <p>Generate color palettes for interface design.</p>
              <Button href="https://colors4ui.com/" external>
                Explore Colors4UI <LuArrowUpRight aria-hidden="true" />
              </Button>
            </div>
          </div>
        </article>
      </div>
      <div className="container-shell skill-links">
        <div className="skill-links__group">
          <div className="skill-links__heading"><h3>Skills I made</h3></div>
          <div className="skill-links__list">
            {mySkills.map((skill) => <SkillLink key={skill.name} {...skill} />)}
          </div>
        </div>
        <div className="skill-links__group">
          <div className="skill-links__heading"><h3>My favs</h3></div>
          <div className="skill-links__list skill-links__list--plain">
            {favoriteSkills.map(({ name, href }) => (
              <Link
                key={name}
                href={href || '#'}
                external={Boolean(href)}
                arrow
                {...(href
                  ? {}
                  : { 'aria-disabled': true, onClick: (event) => event.preventDefault(), title: 'Link coming soon' })}
              >
                {name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
