import { FaDribbble, FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { LuArrowUp, LuArrowUpRight, LuMail } from 'react-icons/lu'
import Button from './Button.jsx'
import { sitePath } from '../lib/paths.js'

const social = [
  ["Dribbble", "https://dribbble.com/sowaa", FaDribbble],
  ["LinkedIn", "https://linkedin.com/in/sovadzn/", FaLinkedinIn],
  ["GitHub", "https://github.com/omgblaay", FaGithub],
];

export default function Footer({ dark = true }) {
  return (
    <footer className={`footer ${dark ? "footer-dark" : ""}`}>
      <div className="container-shell footer-main">
        <div>
          <p className="eyebrow">Have a project in mind?</p>
          <h2>
            Let’s make it
            <br />
            <span>work beautifully.</span>
          </h2>
          <Button href="mailto:krystianblaszczyk05@gmail.com?subject=Let%27s%20work%20together">
            <LuMail aria-hidden="true" />
            Get in touch
          </Button>
        </div>
        <div className="footer-side">
          <p>Design × Development</p>
          <p>
            A designer-developer hybrid building premium digital products with
            advanced Figma systems and custom front-end experiences.
          </p>
          <div className="footer-socials">
            {social.map(([name, href, Icon]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon aria-hidden="true" />
                {name}
                <LuArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="container-shell footer-bottom">
        <span>© {new Date().getFullYear()} Krystian Blaszczyk</span>
        <span>Designed and built with React + Tailwind CSS</span>
        <a href={`${sitePath()}#hero`}>
          Back to top <LuArrowUp aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
