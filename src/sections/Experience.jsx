
import "../styles/experience.css";

const experiences = [
  {
    id: "01",
    category: "GOOGLE · GEMINI",
    title: "Student Ambassador & Champion",
    subtitle: "Google Student Programs",
    description:
      "Worked with the Google Gemini division to bring Google's AI ecosystem closer to students. Promoted Gemini and its tools across campus, conducted product trials, contributed to marketing initiatives and encouraged students to explore practical applications of AI.",
    image: "/images/google-student-ambassador.png",
    imageAlt: "Google Student Ambassador Program logo",
    featured: true,
    tag: "GEMINI · PRODUCT TRIALS · CAMPUS MARKETING",
  },
  {
    id: "02",
    category: "LEADERSHIP",
    title: "Partnerships & Collaboration Head",
    subtitle: "IIEC — CSMU",
    description:
      "Progressed from Operations Head to leading Partnerships & Collaborations. Focused on building external relationships, developing collaboration opportunities and supporting the university's innovation and entrepreneurship ecosystem.",
    image: "/images/ecell-logo.png",
    imageAlt: "IIEC CSMU logo",
    featured: true,
    previousRole: "Previously: Operations Head",
  },
  {
    id: "03",
    category: "ENTREPRENEURSHIP",
    title: "Sponsorship Head",
    subtitle: "National Entrepreneurship Challenge · 2026",
    description:
      "Handling sponsorship outreach and partner communication, building connections with potential sponsors and supporting the execution of the entrepreneurship challenge.",
    image: "/images/nec-2026-logo.png",
    imageAlt: "National Entrepreneurship Challenge 2026 logo",
  },
  {
    id: "04",
    category: "CAMPUS OPERATIONS",
    title: "Operations Team",
    subtitle: "CSMU Placement Cell",
    description:
      "Contributed to placement cell operations through coordination, logistical support and execution of placement-related activities.",
  },
  {
    id: "05",
    category: "EVENT MANAGEMENT",
    title: "Operations & Management",
    subtitle: "TechAstra · CSMU",
    description:
      "Part of the university's technical fest operations and management team for two consecutive years, contributing to event planning, coordination and on-ground execution. Also served as the VALORANT Event Coordinator.",
    image: "/images/techastra-logo.jpeg",
    imageAlt: "TechAstra logo",
    tag: "VALORANT EVENT COORDINATOR",
  },
  {
    id: "06",
    category: "CULTURAL LEADERSHIP",
    title: "Management Co-Head",
    subtitle: "AARAMBH 6.0 · CSMU",
    description:
      "Co-led event management and operational execution for the university's cultural fest, coordinating teams and helping bring large-scale campus events to life.",
  },
  {
    id: "07",
    category: "CAMPUS AMBASSADOR",
    title: "College Ambassador",
    subtitle: "Techfest · IIT Bombay",
    description:
      "Represented IIT Bombay's Techfest within the college community, supporting outreach, student engagement and participation in one of India's major college technical festivals.",
    image: "/images/techfest-iitb-logo.png",
    imageAlt: "Techfest IIT Bombay logo",
  },
  {
    id: "08",
    category: "PROFESSIONAL EXPERIENCE",
    title: "Customer Service Executive",
    subtitle: "Expert Source Global Services",
    description:
      "Worked in an international client-facing environment, handling customer interactions with clients across international markets. Developed experience in professional communication, query resolution, client coordination and managing service expectations.",
  },
];

function Experience() {
  return (
    <section id="experience" className="experience">

      <div className="experience-top">
        <span>04 — THE JOURNEY</span>
        <span>ROLES · PEOPLE · IMPACT</span>
      </div>

      <div className="experience-content">

        <div className="experience-label">
          <span className="experience-dot"></span>
          BEYOND THE CLASSROOM.
        </div>

        <h2 className="experience-heading">
          Building things.
          <br />
          <span>Bringing people together.</span>
        </h2>

        <p className="experience-intro">
          A mix of technology, leadership, campus initiatives
          and professional experience. Every role has taught
          me something different.
        </p>

        <div className="experience-timeline">

          {experiences.map((item) => (
            <article className="experience-item" key={item.id}>

              <div className="experience-marker">
                <span>{item.id}</span>
                <div className="experience-line"></div>
              </div>

              <div
                className={`experience-card ${
                  item.featured ? "experience-featured" : ""
                }`}
              >

                <div className="experience-card-top">

                  <span className="experience-category">
                    {item.category}
                  </span>

                  {item.image && (
                    <img
                      className="experience-logo"
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                    />
                  )}

                </div>

                <div className="experience-card-body">

                  <span className="experience-subtitle">
                    {item.subtitle}
                  </span>

                  <h3>{item.title}</h3>

                  {item.previousRole && (
                    <span className="experience-previous">
                      {item.previousRole}
                    </span>
                  )}

                  <p>{item.description}</p>

                  {item.tag && (
                    <span className="experience-tag">
                      {item.tag}
                    </span>
                  )}

                </div>

                <span className="experience-card-number">
                  {item.id}
                </span>

              </div>
            </article>
          ))}

        </div>

      </div>

      <div className="experience-footer">
        <span>LEARNING THROUGH EXPERIENCE.</span>
        <span>AND STILL JUST GETTING STARTED ↗</span>
      </div>

    </section>
  );
}

export default Experience;
