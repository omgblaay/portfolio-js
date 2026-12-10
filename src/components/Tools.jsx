import { LuArrowUpRight } from "react-icons/lu";
import Button from "./Button.jsx";
import Link from "./Link.jsx";
import { sitePath } from "../lib/paths.js";

const mySkills = [
  {
    name: "UX case study",
    description: "Turn project notes and research into a clear portfolio story",
  },
  {
    name: "CV skill",
    description: "Create and refine a CV from real experience and project work",
  },
];

const favoriteSkills = [
  { name: "Claude Liquid Glass" },
  {
    name: "Frontend Design",
    href: "https://www.skills.sh/anthropics/skills/frontend-design",
  },
  {
    name: "UI/UX Pro Max",
    href: "https://www.skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max",
  },
  {
    name: "Web Design Guidelines",
    href: "https://www.skills.sh/vercel-labs/agent-skills/web-design-guidelines",
  },
  {
    name: "Usability Test Plan",
    href: "https://www.skills.sh/owl-listener/designer-skills/usability-test-plan",
  },
  {
    name: "Interview Script",
    href: "https://www.skills.sh/owl-listener/designer-skills/interview-script",
  },
];

function SkillLink({ name, description }) {
  return (
    <div className="skill-links__card">
      <span>
        <span className="skill-links__category">
          My skill · Link coming soon
        </span>
        <strong>{name}</strong>
        <small>{description}</small>
      </span>
    </div>
  );
}

export default function Tools() {
  return (
    <section id="tools" className="tools-section grid-lines">
      <div className="container-shell section-heading">
        <div>
          <p className="eyebrow">02 / Tools I made</p>
          <h2>Tools I’ve built for designers</h2>
        </div>
        <p>Independent tools for recurring tasks in interface design</p>
      </div>
      <div className="container-shell tool-grid">
        <article className="tool-card reveal">
          <div className="tool-card-media">
            <img src={sitePath("media/tokenify.avif")} alt="" loading="lazy" />
          </div>
          <div className="tool-card-body">
            <div className="tool-card-content">
              <h3>Tokenify: a Figma plugin for design tokens</h3>
              <p>
                Replace repeated colors with variables and manage design tokens
                in Figma
              </p>
              <Button
                href="https://www.figma.com/community/plugin/1396983967915872088/tokenify-replace-colors-with-tokens"
                external
              >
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
            <div className="tool-card-content">
              <h3>Colors4UI: a web app for UI color palettes</h3>
              <p>Generate color palettes for interface design</p>
              <Button href="https://colors4ui.com/" external>
                Explore Colors4UI <LuArrowUpRight aria-hidden="true" />
              </Button>
            </div>
          </div>
        </article>
      </div>
      <div className="container-shell skill-links">
        <div className="skill-links__group">
          <div className="skill-links__heading">
            <h3>Skills I made</h3>
          </div>
          <div className="skill-links__list">
            {mySkills.map((skill) => (
              <SkillLink key={skill.name} {...skill} />
            ))}
          </div>
        </div>
        <div className="skill-links__group">
          <div className="skill-links__heading">
            <h3>My favs</h3>
          </div>
          <div className="skill-links__list skill-links__list--plain">
            {favoriteSkills.map(({ name, href }) =>
              href ? (
                <Link key={name} href={href} external arrow>
                  {name}
                </Link>
              ) : (
                <span key={name} className="skill-links__plain-label">
                  {name}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
