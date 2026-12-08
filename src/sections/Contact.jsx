
import { useState } from "react";
import "../styles/contact.css";

import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaDiscord,
  FaSnapchatGhost,
  FaEnvelope,
} from "react-icons/fa";

const EMAIL = "swayamranjankumar4@gmail.com";

const socials = [
  {
    name: "LinkedIn",
    detail: "Let's connect professionally",
    icon: FaLinkedin,
    link: "https://www.linkedin.com/in/swayam-kumar-swain-6ab052296/",
  },
  {
    name: "GitHub",
    detail: "Explore what I'm building",
    icon: FaGithub,
    link: "https://github.com/PixeL-69",
  },
  {
    name: "Instagram",
    detail: "A little more of my world",
    icon: FaInstagram,
    link: "https://instagram.com/swayhehe19",
  },
  {
    name: "Discord",
    detail: "Let's talk and collaborate",
    icon: FaDiscord,
    link: "https://discord.com/users/pixellluwu69",
  },
  {
    name: "Snapchat",
    detail: "Catch me outside the code",
    icon: FaSnapchatGhost,
    link: "https://www.snapchat.com/add/pixeluwu69",
  },
  {
    name: "Email",
    detail: "For opportunities and enquiries",
    icon: FaEnvelope,
    link: `mailto:${EMAIL}`,
    isEmail: true,
  },
];

function Contact() {
  const [emailCopied, setEmailCopied] = useState(false);

  const handleEmailClick = async (event) => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setEmailCopied(true);

      setTimeout(() => {
        setEmailCopied(false);
      }, 2500);
    } catch (error) {
      const copiedEmail = window.prompt(
        "Copy my email address:",
        EMAIL
      );

      if (copiedEmail !== null) {
        setEmailCopied(true);

        setTimeout(() => {
          setEmailCopied(false);
        }, 2500);
      }
    }
  };

  return (
    <section className="contact" id="contact">

      {/* Section Header */}
      <div className="contact-top">
        <span>06 — GET IN TOUCH</span>
        <span>THE NEXT CHAPTER STARTS HERE</span>
      </div>

      {/* Main Content */}
      <div className="contact-main">

        <div className="contact-label">
          <span className="contact-label-dot"></span>
          HAVE SOMETHING IN MIND?
        </div>

        <h2 className="contact-heading">
          Let's make
          <br />
          <span>something happen.</span>
        </h2>

        <p className="contact-description">
          Got an interesting idea, an opportunity, or just want to talk
          technology, startups and everything in between?
          My inbox is open.
        </p>

        {/* Social Links */}
        <div className="contact-socials">
          {socials.map((social) => {
            const Icon = social.icon;

            return (
              <a
                className="contact-social-card"
                href={social.link}
                key={social.name}
                target={social.isEmail ? undefined : "_blank"}
                rel={
                  social.isEmail
                    ? undefined
                    : "noopener noreferrer"
                }
                onClick={
                  social.isEmail
                    ? handleEmailClick
                    : undefined
                }
                aria-label={
                  social.isEmail
                    ? "Email me or copy my email address"
                    : `Connect with me on ${social.name}`
                }
              >
                <div className="contact-social-icon">
                  <Icon size={22} />
                </div>

                <div className="contact-social-info">
                  <h3>
                    {social.isEmail && emailCopied
                      ? "EMAIL COPIED!"
                      : social.name}
                  </h3>

                  <p>
                    {social.isEmail && emailCopied
                      ? "Address copied — paste it anywhere"
                      : social.detail}
                  </p>
                </div>

                <span className="contact-social-arrow">
                  ↗
                </span>
              </a>
            );
          })}
        </div>

        {/* Availability Indicator */}
        <div className="contact-availability">
          <span className="contact-availability-dot"></span>
          <span>
            OPEN TO INTERNSHIPS · COLLABORATIONS · CONVERSATIONS
          </span>
        </div>

      </div>

      {/* Footer */}
      <div className="contact-footer">
        <span>BUILT WITH CURIOSITY. DRIVEN BY POSSIBILITY.</span>
        <a href="#home">BACK TO TOP ↑</a>
      </div>

    </section>
  );
}

export default Contact;
