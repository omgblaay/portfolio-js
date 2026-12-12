import { stacks } from '../data/portfolio.js'
import WrenchBolt from './WrenchBolt.jsx'
import { sitePath } from '../lib/paths.js'
import {
  SiCapacitor, SiClaude, SiFigma, SiFramer, SiGithub, SiMake,
  SiN8N, SiReact, SiSupabase, SiTailwindcss, SiTypescript,
  SiVercel, SiWebflow,
} from 'react-icons/si'
import {
  LuAtom, LuBlocks, LuComponent, LuDatabase, LuMonitorSmartphone,
  LuMousePointerClick, LuPuzzle, LuSparkles,
} from 'react-icons/lu'

const icons = {
  Webflow: [SiWebflow],
  'Finsweet Attributes': [LuPuzzle],
  'Finsweet Components': [LuBlocks],
  Framer: [SiFramer],
  'Complex CMS': [LuDatabase],
  'React / TypeScript': [SiReact, SiTypescript],
  'Tailwind CSS': [SiTailwindcss],
  Supabase: [SiSupabase],
  Vercel: [SiVercel],
  Capacitor: [SiCapacitor],
  GitHub: [SiGithub],
  Figma: [SiFigma],
  'Design systems': [LuComponent],
  'Atomic Design': [LuAtom],
  'Responsive UI': [LuMonitorSmartphone],
  'Interactive prototyping': [LuMousePointerClick],
  'Figma AI': [LuSparkles],
  'Claude Code': [SiClaude],
  n8n: [SiN8N],
  'Make.com': [SiMake],
}

const logoAssets = {
  'Client First': 'client-first.svg',
  'Lumos V2': 'lumos.png',
  Codex: 'codex.svg',
}

function StackIcon({ name }) {
  const components = icons[name] || []
  return <span className={`stack-tag-icons${components.length > 1 ? ' stack-tag-icons--paired' : ''}`} aria-hidden="true">
    {logoAssets[name]
      ? <img src={sitePath(`media/technology/${logoAssets[name]}`)} alt="" />
      : components.map((Icon, index) => <Icon key={index} />)}
  </span>
}

export default function Stack() {
  return (
    <section id="tech-stack" className="stack-section dark-section grid-lines">
      <div className="container-shell section-heading">
        <div>
          <p className="eyebrow">04 / How I work</p>
          <h2>
            How I build
          </h2>
          <WrenchBolt />
        </div>
        <p>Choosing the right tools for a clear, maintainable result</p>
      </div>
      <div className="container-shell stack-grid">
        {stacks.map(([title, items], i) => (
          <div className="stack-card reveal" key={title}>
            <span className="stack-index">0{i + 1}</span>
            <h3>{title}</h3>
            <div className="stack-tags">
              {items.map((item) => (
                <span key={item}><StackIcon name={item} />{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
