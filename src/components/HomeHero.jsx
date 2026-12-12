import { FaDribbble, FaGithub, FaLinkedinIn, FaYoutube } from "react-icons/fa6";
import { LuArrowUpRight, LuPlay } from "react-icons/lu";
import Button from "./Button.jsx";
import Link, { LinkText } from "./Link.jsx";
import HeroParticles from "./HeroParticles.jsx";
import { sitePath } from "../lib/paths.js";

export default function HomeHero() {
  return (
    <section id="hero" className="home-hero">
      <div className="container-shell hero-content">
        {/* <div className="hero-topline">
          <p className="hero-intro">
            Design + development <span>/ portfolio</span>
          </p>
          <span className="availability">
            <i /> Available for selected projects
          </span>
        </div> */}
        <div className="hero-headline">
          <HeroParticles />
          <div className="hero-title-block">
            <div className="hero-identity">
              <strong>Krystian Błaszczyk</strong>
              <span>Product design / UX / Front-end</span>
            </div>
            <h1>
              Product designer for
              <br />
              complex workflows
            </h1>
            <div className="hero-title-actions">
              <Button href="#selected-work" className="hero-portfolio-repo">
                Explore selected work
                <LuArrowUpRight aria-hidden="true" />
              </Button>
              <Button
                href="https://github.com/omgblaay/portfolio-js"
                external
                className="hero-portfolio-source"
              >
                <FaGithub aria-hidden="true" />
                Portfolio source code
              </Button>
            </div>
          </div>
          <div className="hero-note">
            <p>
              I design and build responsive products, from B2B tools to mobile
              services and creator platforms
            </p>
            <Link href="#about-me" arrow>
              More about me
            </Link>
            <div className="hero-social-links">
              <Button href="https://linkedin.com/in/sovadzn/" external>
                <FaLinkedinIn aria-hidden="true" />
                LinkedIn
              </Button>
              <Button href="https://dribbble.com/sowaa" external>
                <FaDribbble aria-hidden="true" />
                Dribbble
              </Button>
              <Button href="https://github.com/omgblaay" external>
                <FaGithub aria-hidden="true" />
                GitHub
              </Button>
            </div>
          </div>
        </div>
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "2rem",
          }}
        >
          <span>Selected product and web work</span>
          <Link href="#selected-work" arrow="down">
            All projects
          </Link>
        </div>
        <div className="hero-feature-row">
          <Link
            className="hero-feature"
            href={sitePath("project/loadoutize/")}
            aria-label="View Loadoutize case study"
            plain
          >
            <div className="hero-feature-image">
              <img
                src={sitePath("media/loadoutize-cover.png")}
                alt="Loadoutize product on desktop and mobile"
                fetchPriority="high"
              />
              <span className="work-card-launch" aria-hidden="true">
                <LuArrowUpRight />
              </span>
            </div>
            <div className="hero-feature-copy">
              <div className="hero-feature-meta">
                <img
                  className="loadoutize-logo hero-feature-logo"
                  src={sitePath("media/loadoutize-logo.png")}
                  alt=""
                  aria-hidden="true"
                />
                <span className="hero-feature-year">2026–present</span>
              </div>
              <div className="hero-feature-tags">
                <span>Product design</span>
                <span>Development</span>
              </div>
              <div className="hero-feature-details">
                <h2>Designed and built the product from concept to MVP</h2>
                <p>
                  A Modern Warfare 4 platform for exploring, creating, and
                  sharing loadouts
                </p>
                <Link className="hero-feature-link">
                  Read the case study <LuArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Link>
          <a
            className="hero-yt-card"
            href="https://www.youtube.com/watch?v=MbLTsg5Vkms"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Watch episode 1 of my YouTube series Ja vs HR: job-hunting in UX after 6+ years of experience"
          >
            <span className="hero-yt-card-media">
              <img
                src="https://img.youtube.com/vi/MbLTsg5Vkms/maxresdefault.jpg"
                alt=""
                aria-hidden="true"
                loading="lazy"
              />
              <span className="hero-yt-card-badges">
                <span className="hero-yt-card-lang" title="Video in Polish">
                  🇵🇱
                </span>
                <span className="hero-yt-card-duration">11:01</span>
              </span>
              <span className="hero-yt-card-play" aria-hidden="true">
                <LuPlay />
              </span>
            </span>
            <span className="hero-yt-card-copy">
              <span className="hero-yt-card-label">
                <FaYoutube aria-hidden="true" />
                New YouTube series
              </span>
              <strong>Ja vs HR — Episode 1</strong>
              <span className="hero-yt-card-desc">
                Job-hunting in UX after 6+ years of experience: I break down
                real job postings, match them against my background, and apply
                live on camera.
              </span>
              <LinkText className="hero-yt-card-cta">
                Watch episode 1 <LuArrowUpRight aria-hidden="true" />
              </LinkText>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
