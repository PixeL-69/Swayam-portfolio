
import "../styles/projects.css";

function Projects() {
  const openProject = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCardKeyDown = (event, url) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject(url);
    }
  };

  return (
    <section id="projects" className="projects">

      <div className="projects-top">
        <span>03 — THE BUILDS</span>
        <span>THINGS I'VE BUILT</span>
      </div>

      <div className="projects-content">

        <div className="projects-label">
          <span className="projects-dot"></span>
          IDEAS INTO REALITY.
        </div>

        <h2 className="projects-heading">
          Things I've
          <br />
          <span>built.</span>
        </h2>

        {/* PROJECT 01 — SKILLBRIDGE AI */}

        <article
          className="project-card project-featured"
          role="link"
          tabIndex={0}
          aria-label="Visit SkillBridge AI website"
          onClick={() =>
            openProject("https://skill-bridge-ai-brown.vercel.app/")
          }
          onKeyDown={(event) =>
            handleCardKeyDown(
              event,
              "https://skill-bridge-ai-brown.vercel.app/"
            )
          }
        >

          <div className="project-visual project-visual-one">
            <span className="project-visual-number">
              01 / PERSONAL PROJECT
            </span>

            <span className="project-visual-name">
              SKILLBRIDGE AI
            </span>

            <span className="project-visual-symbol">✳</span>
          </div>

          <div className="project-details">

            <div className="project-meta">
              <span>01</span>
              <span>AI / CAREER TECH</span>
            </div>

            <h3>SkillBridge AI</h3>

            <p>
              An AI-powered career mentor designed to help
              people understand their skills, improve their
              resumes and navigate their career journeys.
            </p>

            <div className="project-tags">
              <span>REACT</span>
              <span>TAILWIND CSS</span>
              <span>JAVASCRIPT</span>
              <span>AI</span>
            </div>

            <div className="project-links">

              <span className="project-link-text">
                LIVE PROJECT ↗
              </span>

              <a
                href="https://github.com/PixeL-69/SkillBridgeAI"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => event.stopPropagation()}
              >
                GITHUB ↗
              </a>

            </div>

          </div>
        </article>

        {/* PROJECT 02 — VERIFY AI */}

        <article
          className="project-card project-secondary"
          role="link"
          tabIndex={0}
          aria-label="Visit Verify AI website"
          onClick={() =>
            openProject("https://verify-ai-plum.vercel.app/")
          }
          onKeyDown={(event) =>
            handleCardKeyDown(
              event,
              "https://verify-ai-plum.vercel.app/"
            )
          }
        >

          <div className="project-visual project-visual-two">
            <span className="project-visual-number">
              02 / COLLABORATION
            </span>

            <span className="project-visual-name">
              VERIFY AI
            </span>

            <span className="project-visual-symbol">⌁</span>
          </div>

          <div className="project-details">

            <div className="project-meta">
              <span>02</span>
              <span>AI / DOCUMENT TECHNOLOGY</span>
            </div>

            <h3>Verify AI</h3>

            <p>
              An AI-assisted platform focused on government
              document verification. Collaborated with the
              core builder and contributed to the project.
            </p>

            <div className="project-tags">
              <span>AI</span>
              <span>DOCUMENT VERIFICATION</span>
              <span>COLLABORATION</span>
            </div>

            <div className="project-links">
              <span className="project-link-text">
                LIVE PROJECT ↗
              </span>
            </div>

          </div>
        </article>

        {/* PROJECT 03 — COMING SOON */}

        <article className="project-card project-upcoming">

          <div className="project-upcoming-content">

            <span className="project-visual-number">
              03 / IN PROGRESS
            </span>

            <span className="project-upcoming-plus">+</span>

            <h3>
              Something new
              <br />
              is taking shape.
            </h3>

            <span className="project-upcoming-status">
              CURRENTLY BUILDING
              <span className="projects-dot"></span>
            </span>

          </div>

        </article>

      </div>

      <div className="projects-footer">
        <span>BUILT WITH CURIOSITY.</span>
        <span>MORE COMING SOON ↓</span>
      </div>

    </section>
  );
}

export default Projects;
