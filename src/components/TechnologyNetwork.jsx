import { useEffect, useId, useRef, useState } from "react";
import { projectTechnologies } from "../data/projectTechnologies.js";

const logos = {
  Figma: "figma-custom.png", Codex: "codex.svg", "Claude Code": "claude-code.svg",
  OpenCode: "opencode.svg", Supabase: "supabase.svg", Vercel: "vercel.svg",
  React: "react.svg", "Next.js": "nextjs.svg", "Tailwind CSS": "tailwindcss.svg",
  Webflow: "webflow.svg", GSAP: "gsap.svg", TypeScript: "typescript.svg",
  "Client First": "client-first.svg", Lumos: "lumos.png",
};

const colors = {
  Figma: "#a259ff", Codex: "#f4f4f4", "Claude Code": "#d97757",
  OpenCode: "#f5a65b", Supabase: "#3ecf8e", Vercel: "#f2f2f2",
  React: "#61dafb", "Next.js": "#f2f2f2", "Tailwind CSS": "#38bdf8",
  Webflow: "#4383ff", GSAP: "#88ce02", TypeScript: "#3178c6",
  "Client First": "#2d62ff", Lumos: "#b7ef3e",
};

function geometry(stage, parent, nodes) {
  const bounds = stage.getBoundingClientRect();
  const source = parent.getBoundingClientRect();
  const fromX = source.left + source.width / 2 - bounds.left;
  const fromY = source.bottom - bounds.top;
  return nodes.map((node) => {
    const target = node.getBoundingClientRect();
    const toX = target.left + target.width / 2 - bounds.left;
    const toY = target.bottom - bounds.top;
    const bend = Math.max(20, (fromY - toY) * 0.52);
    return `M ${fromX} ${fromY} C ${fromX} ${fromY - bend}, ${toX} ${toY + bend}, ${toX} ${toY}`;
  });
}

export default function TechnologyNetwork({ slug }) {
  const technologies = projectTechnologies[slug] || [];
  const titleId = useId();
  const stageRef = useRef(null);
  const parentRef = useRef(null);
  const nodeRefs = useRef([]);
  const [paths, setPaths] = useState([]);
  const [active, setActive] = useState(-1);
  const [visible, setVisible] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    const parent = parentRef.current;
    if (!stage || !parent || !technologies.length) return undefined;
    const nodes = nodeRefs.current.slice(0, technologies.length);
    const update = () => setPaths(geometry(stage, parent, nodes));
    update();
    const resize = new ResizeObserver(update);
    resize.observe(stage);
    resize.observe(parent);
    nodes.forEach((node) => node && resize.observe(node));
    return () => resize.disconnect();
  }, [slug, technologies.length]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setMotionAllowed(!motion.matches);
    updateMotion();
    motion.addEventListener("change", updateMotion);
    let intersecting = false;
    const updateVisibility = () => setVisible(intersecting && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      intersecting = entry.isIntersecting;
      updateVisibility();
    });
    observer.observe(stage);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      motion.removeEventListener("change", updateMotion);
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!visible || !motionAllowed || paths.length !== technologies.length) {
      setActive(-1);
      return undefined;
    }
    setActive(0);
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % technologies.length),
      1900,
    );
    return () => window.clearInterval(timer);
  }, [visible, motionAllowed, paths.length, technologies.length]);

  if (!technologies.length) return null;

  return (
    <section className="case-study-section case-study-wide technology-section" aria-labelledby={titleId} ref={stageRef}>
      <svg className="technology-network__wires" aria-hidden="true" width="100%" height="100%">
        {paths.map((path, index) => (
          <path key={`${technologies[index]}-wire`} d={path} className="technology-network__wire" />
        ))}
        {active >= 0 && paths[active] && (
          <path key={`${slug}-${active}`} d={paths[active]} className="technology-network__spark" pathLength="1" />
        )}
      </svg>
      <div className="technology-network" ref={parentRef}>
        <div className="technology-section__heading">
          <h2 id={titleId}>Technologies and tools</h2>
        </div>
        <div className="technology-network__nodes">
          {technologies.map((name, index) => (
            <div
              className={`technology-network__node${active === index ? " is-active" : ""}`}
              key={name}
              ref={(node) => { nodeRefs.current[index] = node; }}
              style={{ "--node-color": colors[name] || "#ddd" }}
              tabIndex={0}
              role="img"
              aria-label={name}
            >
              <img src={`/media/technology/${logos[name]}`} alt="" aria-hidden="true" />
              <span className="technology-network__tooltip" aria-hidden="true">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
