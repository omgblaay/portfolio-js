import { useEffect, useRef, useState } from 'react'
import { LuMail, LuMenu, LuX } from 'react-icons/lu'
import Button from './Button.jsx'
import Link from './Link.jsx'
import { sitePath } from '../lib/paths.js'

const logo = sitePath('media/logo.svg')

export default function Header({ dark = false }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 56);
  const [overDark, setOverDark] = useState(dark);
  const headerRef = useRef(null);
  const home = !dark;

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 56);
      if (dark) {
        setOverDark(true);
        return;
      }

      const line = (headerRef.current?.getBoundingClientRect().height || 68) / 2;
      const sections = document.querySelectorAll('.hero-feature, .work-section, .stack-section, .footer-dark');
      setOverDark([...sections].some((section) => {
        const { top, bottom } = section.getBoundingClientRect();
        return top <= line && bottom > line;
      }));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [dark]);

  return (
    <header ref={headerRef} className={`site-header ${dark ? "site-header-dark" : ""} ${scrolled ? "is-scrolled" : ""} ${overDark ? "is-over-dark" : ""}`}>
      <div className="header-inner">
        <Link
          href={sitePath()}
          className="brand"
          plain
          aria-label="Krystian Blaszczyk home"
        >
          <img src={logo} alt="" />
        </Link>
        <nav
          className={`header-links ${open ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          <Button href={home ? "#selected-work" : `${sitePath()}#selected-work`} className="nav-link" indicator={false} onClick={() => setOpen(false)}>
            Works <span className="nav-count">6</span>
          </Button>
          <Button href={home ? "#tools" : `${sitePath()}#tools`} className="nav-link" indicator={false} onClick={() => setOpen(false)}>
            Tools <span className="nav-count">2</span>
          </Button>
          <Button href={home ? "#about-me" : `${sitePath()}#about-me`} className="nav-link" indicator={false} onClick={() => setOpen(false)}>
            About me
          </Button>
          <Button href={home ? "#tech-stack" : `${sitePath()}#tech-stack`} className="nav-link" indicator={false} onClick={() => setOpen(false)}>
            Tech stack
          </Button>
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
