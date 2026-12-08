
import { useEffect, useRef } from "react";
import { heroAnimation } from "../utils/animations";

function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const cleanup = heroAnimation(heroRef.current);
    return cleanup;
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>

      {/* Background elements */}
      <div className="hero-glow"></div>
      <div className="hero-grid"></div>

      {/* Top information */}
      <div className="hero-top">
        <span>PORTFOLIO — 2026/27</span>
        <span>BASED IN INDIA · OPEN TO OPPORTUNITIES</span>
      </div>

      {/* Hero layout */}
      <div className="hero-layout">

        {/* Left: Main content */}
        <div className="hero-content">

          <div className="hero-intro">
            <span className="hero-dot"></span>
            <span>NOT JUST ANOTHER TAB.</span>
          </div>

          <h1 className="hero-title">
            <span className="hero-line">
              <span className="hero-line-inner">TECH.</span>
            </span>

            <span className="hero-line">
              <span className="hero-line-inner">PEOPLE.</span>
            </span>

            <span className="hero-line">
              <span className="hero-line-inner hero-outline">
                POSSIBILITIES.
              </span>
            </span>
          </h1>

          <div className="hero-bottom">

            <div className="hero-description">
              <h2>Hey, I'm Swayam.</h2>
              <p>
                Into technology, building things, meeting
                interesting people and occasionally taking
                on more than I can handle.
              </p>
            </div>

            <a href="#about" className="hero-cta">
              GET TO KNOW ME
              <span>↗</span>
            </a>

          </div>
        </div>

        {/* Right: Speaking portrait */}
        <div className="hero-portrait">
          <div className="hero-portrait-glow"></div>
          <img
            src="/images/swayam-speaking.png"
            alt="Swayam speaking at a podium"
          />
        </div>

      </div>

      {/* Bottom information */}
      <div className="hero-footer">
        <span>SCROLL TO EXPLORE ↓</span>
        <span>01 — 06</span>
      </div>

    </section>
  );
}

export default Hero;
