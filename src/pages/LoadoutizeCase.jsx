import React, { useEffect, useRef, useState } from "react";
import Button from "../components/Button.jsx";
import Link from "../components/Link.jsx";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import LoadoutCardShowcase from "../components/LoadoutCardShowcase.jsx";
import TechnologyNetwork from "../components/TechnologyNetwork.jsx";
import CaseStudyTitleBar from "../components/CaseStudyTitleBar.jsx";
import { sitePath } from "../lib/paths.js";
import { LuArrowUpRight } from "react-icons/lu";

const sections = [
  ["Context", "context"],
  ["Problem", "problem"],
  ["Approach", "approach"],
  ["Product", "product"],
  ["Outcome", "outcome"],
];

function SectionHeading({ number, title, aside }) {
  return (
    <div className="case-study-heading">
      <span className="case-study-number">{number}</span>
      <h2>{title}</h2>
      {aside && <p>{aside}</p>}
    </div>
  );
}

function LoadoutizeCase() {
  const [active, setActive] = useState("context");
  const titleRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.2, 0.5, 1] },
    );
    sections.forEach(([, id]) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="case-study">
      <Header dark />
      <main>
        <section
          className="case-study-hero case-study-wide"
          aria-labelledby="case-title"
        >
          <div className="case-study-intro">
            <img
              className="loadoutize-logo case-study-project-logo"
              src={sitePath("media/loadoutize-logo.png")}
              alt=""
              aria-hidden="true"
            />
            <p className="case-study-kicker">
              Independent product · UX case study · 2026
            </p>
            <h1 id="case-title" ref={titleRef}>
              Loadoutize
            </h1>
            <CaseStudyTitleBar title="Loadoutize" titleRef={titleRef} />
            <p>
              A shareable home for gaming loadouts, connecting a creator’s build
              to the content where players discovered it
            </p>
            <div className="case-study-hero-actions">
              <Button href="https://loadoutize.com/" external>
                Explore the product <LuArrowUpRight aria-hidden="true" />
              </Button>
              <Button
                href="https://www.figma.com/design/k7JJdO2la2uhtw4roh0ftj/Loadoutize-DS?node-id=0-1&p=f&t=G4FTAEdzdsqGx6js-0"
                external
                className="case-study-figma-button"
              >
                <svg
                  className="figma-mark"
                  viewBox="0 0 24 36"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path fill="#F24E1E" d="M6 0h6v12H6A6 6 0 0 1 6 0Z" />
                  <path fill="#FF7262" d="M12 0h6a6 6 0 0 1 0 12h-6Z" />
                  <path fill="#A259FF" d="M6 12h6v12H6a6 6 0 0 1 0-12Z" />
                  <circle fill="#1ABCFE" cx="18" cy="18" r="6" />
                  <path fill="#0ACF83" d="M6 24h6v6a6 6 0 1 1-6-6Z" />
                </svg>
                Figma design system <LuArrowUpRight aria-hidden="true" />
              </Button>
            </div>
          </div>
          <div className="case-study-hero-image">
            <img
              src={sitePath("media/loadoutize-cover.png")}
              alt="Loadoutize product shown on desktop and mobile"
            />
          </div>
          <dl className="case-study-facts">
            <div>
              <dt>Project</dt>
              <dd>Self-initiated product</dd>
            </div>
            <div>
              <dt>My role</dt>
              <dd>Product design and development</dd>
            </div>
            <div>
              <dt>Platform</dt>
              <dd>Responsive web app</dd>
            </div>
            <div>
              <dt>Scope of this case</dt>
              <dd>Initial single-game MVP</dd>
            </div>
          </dl>
        </section>

        <section className="case-study-section case-study-wide" id="context">
          <SectionHeading
            number="01"
            title="A useful build needs a source"
            aside="Context and audience"
          />
          <div className="case-study-brief">
            <p>
              Loadoutize began as a self-initiated product for a familiar
              exchange around gaming content: a player sees a creator’s setup
              and wants enough detail to reproduce it. The product brings the
              build, its creator, and the source content onto one page that can
              be shared again
            </p>
            <div className="case-study-callout">
              <span>Two sides of the same exchange</span>
              <h3>
                Creators need a repeatable way to publish. Players need a
                reliable way to recreate
              </h3>
            </div>
          </div>
          <div className="case-study-context-grid">
            <div>
              <h3>Creators</h3>
              <p>
                Publish a loadout once and point viewers to the same detailed
                answer across videos, streams, and profiles
              </p>
            </div>
            <div>
              <h3>Players</h3>
              <p>
                Inspect the weapon and attachment configuration alongside the
                creator and video that made it relevant
              </p>
            </div>
            <div>
              <h3>Product opportunity</h3>
              <p>
                Existing build discovery often emphasizes what is currently
                strong. Loadoutize focuses on the specific setup connected to a
                piece of creator content. This positioning is a product
                hypothesis, not a measured market finding
              </p>
            </div>
          </div>
        </section>

        <section className="case-study-section case-study-wide" id="problem">
          <SectionHeading
            number="02"
            title="The link between video and build was missing"
            aside="Problem and scope"
          />
          <div className="case-study-brief">
            <p>
              When setup details live in comments, descriptions, or separate
              posts, a viewer must piece together the exact configuration. The
              project asked whether one permanent, structured build page could
              make publishing easier for creators and recreation clearer for
              players
            </p>
          </div>
          <div className="case-study-decisions">
            <div className="case-study-decision">
              <span>01 / Define the object</span>
              <h3>One build, one page</h3>
              <p>
                The build became the central unit of the experience, with
                weapon, attachments, creator, and source content kept together
              </p>
            </div>
            <div className="case-study-decision">
              <span>02 / Keep creation guided</span>
              <h3>Reduce missing details</h3>
              <p>
                Choosing a game and weapon before filling attachment slots gives
                creators a more structured path to publishing
              </p>
            </div>
            <div className="case-study-decision">
              <span>03 / Narrow the release</span>
              <h3>Start with one game</h3>
              <p>
                The MVP limits its content scope so the core create, inspect,
                and share flow can be developed as one coherent experience
              </p>
            </div>
          </div>
        </section>

        <section className="case-study-section case-study-wide" id="approach">
          <SectionHeading
            number="03"
            title="Turn the question into a repeatable flow"
            aside="Design decisions"
          />
          <div className="case-study-flow" aria-label="Core product flow">
            {[
              ["Discover", "Find a build by game, weapon, mode, or creator"],
              [
                "Inspect",
                "See the attachment setup with its creator and content context",
              ],
              ["Create", "Fill guided slots for a chosen game and weapon"],
              [
                "Share",
                "Use a permanent page and QR code wherever the question appears",
              ],
            ].map(([title, description], index) => (
              <div key={title}>
                <span className="case-study-flow-line" aria-hidden="true" />
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
          <p className="case-study-bridge">
            This sequence connects the player’s discovery path to the creator’s
            publishing path. It also gave each interface a clear job: browsing
            should support comparison; the builder should support completeness;
            the published page should support accurate recreation and reuse
          </p>
        </section>

        <section className="case-study-section case-study-wide" id="product">
          <SectionHeading
            number="04"
            title="Three moments make the build usable"
            aside="The delivered experience"
          />
          <div className="case-study-screens">
            <article className="case-study-screen">
              <div className="case-study-screen-copy">
                <span>Discover</span>
                <h3>Compare before opening</h3>
                <p>
                  Build previews expose weapon and setup cues, helping players
                  decide which result is relevant
                </p>
              </div>
              <img
                src={sitePath("media/loadoutize-discover-cards.png")}
                alt="Loadoutize discovery cards showing weapon builds, ratings, and attachments"
                loading="lazy"
              />
            </article>
            <article className="case-study-screen">
              <div className="case-study-screen-copy">
                <span>Create</span>
                <h3>Publish with structure</h3>
                <p>
                  The builder guides creators through the loadout details and
                  connects the result to their account
                </p>
              </div>
              <img
                src={sitePath("media/loadoutize-builder.avif")}
                alt="Loadoutize creator and build interface"
                loading="lazy"
              />
            </article>
            <article className="case-study-screen">
              <div className="case-study-screen-copy">
                <span>Share</span>
                <h3>Keep the answer together</h3>
                <p>
                  The published build combines its configuration, creator,
                  source video, and QR handoff in one place
                </p>
              </div>
              <img
                src={sitePath("media/loadoutize-share-build.png")}
                alt="Published Loadoutize build with weapon attachments, game code, and sharing details"
                loading="lazy"
              />
            </article>
          </div>
          <LoadoutCardShowcase />
          <div className="case-study-build">
            <p>
              I designed the interface system in Figma and carried the product
              into a working web MVP. The implementation uses React and
              TypeScript, with content and account services supporting the
              publishing flow
            </p>
          </div>
        </section>

        <TechnologyNetwork slug="loadoutize" />

        <section className="case-study-section case-study-wide" id="outcome">
          <SectionHeading
            number="05"
            title="The initial MVP shipped; effectiveness still needs testing"
            aside="Outcome and next steps"
          />
          <div className="case-study-reflection">
            <div>
              <h3>What exists now</h3>
              <p>
                The initial single-game MVP supports discovering, creating,
                publishing, and sharing loadouts. Each published page connects a
                setup with its creator and source content
              </p>
              <p>
                The live product now also shows search by video link and a
                browser extension. Those later additions are outside the design
                process documented in this case
              </p>
              <p className="case-study-caveat">
                This case does not include measured usability results, adoption
                data, or business impact. It documents the delivered flow, not
                proof that the original problem was solved
              </p>
            </div>
            <div>
              <h3>What I would test next</h3>
              <ol>
                <li>
                  Can a creator publish a complete, accurate build and attach
                  its source video without help?
                </li>
                <li>
                  Can a player reproduce every attachment from a shared page?
                </li>
                <li>
                  Does a reusable link reduce repeated setup questions across
                  channels?
                </li>
              </ol>
              <p>
                Publishing completion, attachment accuracy, link reuse, and
                repeated questions would help determine whether the product
                solves the problem that prompted it
              </p>
            </div>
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
      <nav className="case-index" aria-label="Case study sections">
        <div className="case-index-inner">
          {sections.map(([label, id], index) => {
            const activeIndex = sections.findIndex(
              ([, sectionId]) => sectionId === active,
            );
            const isActive = active === id;
            const isAdjacent = Math.abs(index - activeIndex) === 1;
            return (
              <Link
                key={id}
                href={`#${id}`}
                plain
                className={`case-index-link${isActive ? " is-active" : ""}${isAdjacent ? " is-adjacent" : ""}`}
                aria-current={isActive ? "location" : undefined}
                aria-label={label}
              >
                <span className="case-index-label">{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default LoadoutizeCase;
