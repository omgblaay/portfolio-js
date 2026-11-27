import { LuArrowUpRight } from 'react-icons/lu'
import Button from './Button.jsx'
import { sitePath } from '../lib/paths.js'

export default function Tools() {
  return (
    <section id="tools" className="tools-section grid-lines">
      <div className="container-shell section-heading">
        <div>
          <p className="eyebrow">02 / Tools I made</p>
          <h2>
            Tools<span className="heading-count">02</span>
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
    </section>
  );
}
