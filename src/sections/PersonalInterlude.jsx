
import "../styles/personal-interlude.css";

function PersonalInterlude() {
  return (
    <section className="personal-interlude">

      <div className="interlude-content">

        <div className="interlude-label">
          <span className="interlude-dot"></span>
          BEYOND THE WORK.
        </div>

        <h2 className="interlude-heading">
          ALWAYS
          <br />
          CURIOUS.
          <br />
          <span>NEVER STANDING STILL.</span>
        </h2>

        <p className="interlude-description">
          A little glimpse beyond the code, projects and
          everything in between. Always exploring,
          always discovering what's next.
        </p>

        <div className="interlude-caption">
          <span>THE PERSON BEHIND THE PIXELS.</span>
          <span>03 / 03</span>
        </div>

      </div>

      <div className="interlude-visual">
        <div className="interlude-photo-frame">
          <img
            src="/images/swayam-phone.jpeg"
            alt="Swayam checking his phone in a casual campus setting"
            className="interlude-photo"
          />

          <div className="interlude-photo-overlay"></div>

          <span className="interlude-photo-tag">
            OFF THE CLOCK.
          </span>
        </div>
      </div>

    </section>
  );
}

export default PersonalInterlude;
