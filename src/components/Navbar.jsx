
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navRef = useRef(null);
  const linksRef = useRef(null);

  // Animate navigation links when menu opens
  useEffect(() => {
    const links = linksRef.current?.querySelectorAll("a");

    if (!links || !menuOpen) return;

    gsap.fromTo(
      links,
      {
        y: 25,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "all",
      }
    );
  }, [menuOpen]);

  return (
    <header className="navbar" ref={navRef}>

      {/* BRAND */}
      <div className="nav-logo">
        <a href="#home">
          <span className="logo-main">SWAYAM</span>
          <span className="logo-sub">KUMAR SWAIN</span>
        </a>
      </div>

      {/* NAVIGATION LINKS */}
      <nav
        className={`nav-links ${menuOpen ? "active" : ""}`}
        ref={linksRef}
      >
        <a href="#about" onClick={() => setMenuOpen(false)}>
  <span className="nav-number">01</span>
  <span className="nav-text">ABOUT</span>
  <span className="nav-arrow">↗</span>
</a>

<a href="#projects" onClick={() => setMenuOpen(false)}>
  <span className="nav-number">02</span>
  <span className="nav-text">PROJECTS</span>
  <span className="nav-arrow">↗</span>
</a>

<a href="#experience" onClick={() => setMenuOpen(false)}>
  <span className="nav-number">03</span>
  <span className="nav-text">EXPERIENCE</span>
  <span className="nav-arrow">↗</span>
</a>

<a href="#contact" onClick={() => setMenuOpen(false)}>
  <span className="nav-number">04</span>
  <span className="nav-text">CONTACT</span>
  <span className="nav-arrow">↗</span>
</a>
      </nav>

      {/* MENU BUTTON */}
      <button
        className={`nav-menu ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
      >
        <span>{menuOpen ? "CLOSE" : "MENU"}</span>
        <span className="menu-icon">
          {menuOpen ? "×" : "+"}
        </span>
      </button>

    </header>
  );
}

export default Navbar;
