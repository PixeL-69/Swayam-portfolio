
import "../styles/about.css";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-top">
        <span>02 — ABOUT ME</span>
        <span>A LITTLE CONTEXT</span>
      </div>

      <div className="about-content">

        <div className="about-copy">

          <div className="about-label">
            <span className="about-dot"></span>
            MORE THAN A JOB TITLE.
          </div>

          <h2 className="about-heading">
            Curious by nature.
            <br />
            <span>Driven by possibility.</span>
          </h2>

          <div className="about-description">
            <p>
              I'm a Computer Science student specialising in
              AI & Machine Learning, fascinated by the space
              where technology, creativity and people meet.
            </p>

            <p>
              Beyond code, I enjoy building ideas, bringing
              people together, taking ownership and turning
              ambitious plans into things that actually happen.
            </p>
          </div>

        </div>

        <div className="about-visual">
          <div className="about-photo-frame">
            <img
              src="/images/swayam-cafe.jpeg"
              alt="Swayam enjoying a moment at a cafe"
              className="about-photo"
            />

            <div className="about-photo-caption">
              <span>BEYOND THE SCREEN.</span>
              <span>02 / 06</span>
            </div>
          </div>
        </div>

      </div>

      <div className="about-footer">
        <span>ALWAYS LEARNING. ALWAYS BUILDING.</span>
        <span>SCROLL TO DISCOVER ↓</span>
      </div>

    </section>
  );
}

export default About;
