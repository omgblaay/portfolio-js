import { stacks } from '../data/portfolio.js'

export default function Stack() {
  return (
    <section id="tech-stack" className="stack-section dark-section grid-lines">
      <div className="container-shell section-heading">
        <div>
          <p className="eyebrow">04 / How I work</p>
          <h2>
            How I build<span className="period">.</span>
          </h2>
        </div>
        <p>Choosing the right tools for a clear, maintainable result.</p>
      </div>
      <div className="container-shell stack-grid">
        {stacks.map(([title, items], i) => (
          <div className="stack-card reveal" key={title}>
            <span className="stack-index">0{i + 1}</span>
            <h3>{title}</h3>
            <div className="stack-tags">
              {items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
