import { useState } from 'react'
import { LuMail, LuMenu, LuX } from 'react-icons/lu'
import Button from './Button.jsx'
import { sitePath } from '../lib/paths.js'

const logo = sitePath('media/logo.svg')

export default function Header({ dark = false }) {
  const [open, setOpen] = useState(false);
  const home = !dark;
  return (
    <header className={`site-header ${dark ? "site-header-dark" : ""}`}>
      <div className="header-inner">
        <a
          href={sitePath()}
          className="brand"
          aria-label="Krystian Blaszczyk home"
        >
          <img src={logo} alt="" />
        </a>
        <nav
          className={`header-links ${open ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          <a
            href={home ? "#selected-work" : `${sitePath()}#selected-work`}
            onClick={() => setOpen(false)}
          >
            Works <span className="nav-count">6</span>
          </a>
          <a
            href={home ? "#tools" : `${sitePath()}#tools`}
            onClick={() => setOpen(false)}
          >
            Tools <span className="nav-count">2</span>
          </a>
          <a
            href={home ? "#about-me" : `${sitePath()}#about-me`}
            onClick={() => setOpen(false)}
          >
            About me
          </a>
          <a
            href={home ? "#tech-stack" : `${sitePath()}#tech-stack`}
            onClick={() => setOpen(false)}
          >
            Tech stack
          </a>
          <Button
            href="mailto:krystianblaszczyk05@gmail.com?subject=Portfolio%20enquiry"
            className="mobile-contact"
          >
            <LuMail aria-hidden="true" />
            Get in touch
          </Button>
        </nav>
        <div className="header-actions">
          <Button
            href="mailto:krystianblaszczyk05@gmail.com?subject=Portfolio%20enquiry"
            className="header-contact"
          >
            <LuMail aria-hidden="true" />
            Get in touch
          </Button>
          <Button
            className="menu-toggle"
            indicator={false}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
            {open ? "Close" : "Menu"}
          </Button>
        </div>
      </div>
    </header>
  );
}
