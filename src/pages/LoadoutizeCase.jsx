import React, { useRef } from "react";
import Button from "../components/Button.jsx";
import Header from "../components/Header.jsx";
import CaseFooter from "../components/CaseFooter.jsx";
import LoadoutCardShowcase from "../components/LoadoutCardShowcase.jsx";
import TechnologyNetwork from "../components/TechnologyNetwork.jsx";
import CaseStudyTitleBar from "../components/CaseStudyTitleBar.jsx";
import CaseLayout from "../components/CaseLayout.jsx";
import { sitePath } from "../lib/paths.js";
import { LuArrowUpRight, LuMedal, LuThumbsUp } from "react-icons/lu";

const sections = [
  ["Context", "context"],
  ["Problem", "problem"],
  ["Approach", "approach"],
  ["Rating", "rating"],
  ["Product", "product"],
  ["Outcome", "outcome"],
];

function SectionHeading({ number, title, aside }) {
  return (
    <div className="case-study-heading">
      <h2>{title}</h2>
      {aside && <p>{aside}</p>}
    </div>
  );
}

function LoadoutizeCase() {
  const titleRef = useRef(null);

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
              Independent product · UX case study · 2026–present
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

        <CaseLayout sections={sections}>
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

        <section className="case-study-section case-study-wide" id="rating">
          <SectionHeading
            title="One early vote should not outrank five hundred"
            aside="Alternative considered"
          />
          <div className="case-study-brief">
            <p>
              The first version stored a single like counter. Anyone could
              click it repeatedly, and the rating ring on cards showed a
              placeholder value. Before connecting real ratings, I wrote down
              two ways to rank builds and compared them on paper
            </p>
          </div>
          <div className="case-study-decisions case-study-decisions--compare">
            <div className="case-study-decision">
              <div className="decision-icon decision-icon--rejected" aria-hidden="true">
                <span className="decision-icon__tile"><LuThumbsUp /></span>
                <span className="decision-icon__chip">100%</span>
              </div>
              <span>Considered / Rejected</span>
              <h3>One number from likes</h3>
              <p>
                Show and sort builds by their like count or a single approval
                percentage. It is simple, but a like count ignores dislikes,
                and a percentage gives a build with one like 100%, enough to
                outrank a build with 500 likes and 50 dislikes
              </p>
            </div>
            <div className="case-study-decision">
              <div className="decision-icon decision-icon--chosen" aria-hidden="true">
                <span className="decision-icon__tile"><LuMedal /></span>
                <span className="decision-icon__chip">S-</span>
              </div>
              <span>Chosen / Shipped</span>
              <h3>Two numbers with two jobs</h3>
              <p>
                An approval grade from likes and dislikes appears only after 5
                votes; until then the card says there is not enough data. A
                separate score, likes + 2 × favorites − dislikes, takes volume
                into account. Reactions are stored per user, so each person can
                vote once and undo it
              </p>
            </div>
          </div>
          <figure className="case-study-compare-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Build</th>
                  <th scope="col">Votes</th>
                  <th scope="col">One percentage</th>
                  <th scope="col">Shipped approach</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">A</th>
                  <td>1 like</td>
                  <td>100%, listed first</td>
                  <td>No grade yet, listed after rated builds</td>
                </tr>
                <tr>
                  <th scope="row">B</th>
                  <td>500 likes, 50 dislikes</td>
                  <td>91%, listed second</td>
                  <td>S- grade (91%), listed first</td>
                </tr>
              </tbody>
            </table>
            <figcaption>
              Worked example from my design plan, not user data
            </figcaption>
          </figure>
          <p className="case-study-bridge">
            The plan changed during implementation. It weighted favorites
            inside the percentage and showed a grade after 3 votes; the release
            counts only likes and dislikes towards the grade, keeps favorites in
            the score, and waits for 5 votes. The chosen approach was not tested
            with users, and the vote threshold and favorite weight are still
            starting guesses that need real usage data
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
        </CaseLayout>
      </main>
      <CaseFooter />
    </div>
  );
}

export default LoadoutizeCase;
