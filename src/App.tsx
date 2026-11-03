import { useState, type MouseEvent } from 'react';
import { BrochureViewer } from './components/BrochureViewer';
import { FloatingContact } from './components/FloatingContact';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import {
  ABOUT_STATS,
  BROCHURE_COVER_IMAGE,
  COMMITTEES,
  EXTERNAL_LINKS,
  FAQ_ITEMS,
  TEAM_MEMBERS,
} from './data/summitData';

function getRotationClass(rotation: string): string {
  switch (rotation) {
    case '-2deg':
      return 'rot-n2';
    case '-1.5deg':
      return 'rot-n1-5';
    case '-1deg':
      return 'rot-n1';
    case '1deg':
      return 'rot-p1';
    case '1.5deg':
      return 'rot-p1-5';
    default:
      return '';
  }
}

export default function App() {
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);

  const handleOpenBrochure = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsBrochureOpen(true);
  };

  return (
    <>
      <FloatingContact />
      <Navbar />

      <main>
        <HeroSection />

        <section className="register" id="register">
          <div className="section-label">Registration Open</div>
          <h2 className="section-title">
            Take your seat
            <br />
            at the table.
          </h2>
          <p className="intro">
            Pick your preferred committee before the official registration
            announcement. Committee allocations are first-come, first-served,
            subject to availability.
          </p>
          <div className="committees">
            {COMMITTEES.map((committee) => (
              <span key={committee}>{committee}</span>
            ))}
          </div>
          <a
            className="reg-btn"
            href={EXTERNAL_LINKS.registrationForm}
            target="_blank"
            rel="noopener noreferrer"
          >
            Register Now →
          </a>
          <p className="reg-note">
            Day 1 is free · ₹99 for the remaining days · 100% online on Google
            Meet
          </p>
        </section>

        <section className="about" id="about">
          <div className="section-label">01 / The Summit</div>
          <h2 className="section-title">
            Diplomacy,
            <br />
            but make it yours.
          </h2>
          <p className="intro">
            The Global Diplomatic Summit is a fully remote, student-led platform
            built to help young people explore international affairs, public
            speaking, negotiation and leadership through an engaging MUN
            experience.
          </p>
          <div className="stat-grid">
            {ABOUT_STATS.map((stat) => (
              <div
                key={stat.label}
                className={`stat ${getRotationClass(stat.rotation)}`}
              >
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workshop" id="workshop">
          <div className="section-label">02 / Workshop</div>
          <h2 className="section-title">
            Two days.
            <br />
            One starting point.
          </h2>
          <p className="intro">
            Build your confidence before you enter committee. Learn the
            essentials and get ready to take your seat at the table.
          </p>
          <div className="cards duo">
            <article className="card rot-n1">
              <div className="num">WORKSHOP • 14–15 NOVEMBER</div>
              <h3>Diplomacy 101</h3>
              <p>
                An introduction to MUN, diplomacy, research, speeches, procedure
                and the basics you need to participate confidently — plus
                practical prep on negotiation, caucusing and resolution writing.
              </p>
              <div className="price">Day 1 free</div>
              <p className="workshop-fee-note">₹99 for the remaining days</p>
              <a href="#register">Join the Workshop →</a>
            </article>

            <a
              className="card sticky brochure rot-p1-5"
              id="openBrochure"
              href="#brochure"
              role="button"
              onClick={handleOpenBrochure}
            >
              <div className="tape"></div>
              <div className="num">BROCHURE</div>
              <img src={BROCHURE_COVER_IMAGE} alt="Brochure cover" />
              <h3>Brochure</h3>
              <span className="tap">Tap to view brochure</span>
            </a>
          </div>
        </section>

        <section className="team" id="team">
          <div className="section-label">03 / The Secretariat</div>
          <h2 className="section-title">
            Meet the team
            <br />
            behind the table.
          </h2>
          <p className="intro">
            Meet the dedicated team orchestrating the Global Diplomatic Summit.
          </p>
          <div className="team-grid">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className={`team-card ${getRotationClass(member.rotation)}`}
              >
                <div className="team-avatar has-photo">
                  <img src={member.image} alt={member.name} />
                </div>
                <h4>{member.name}</h4>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="faq" id="faq">
          <div className="section-label">04 / FAQs</div>
          <h2 className="section-title">
            Questions,
            <br />
            answered.
          </h2>
          <p className="intro">
            Everything you need to know before you join the Global Diplomatic
            Summit.
          </p>
          <div className="faq-list">
            {FAQ_ITEMS.map((faq) => (
              <details key={faq.question} className="faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="section-label">05 / Contact &amp; Registration</div>
          <h2 className="section-title">Your seat at the table awaits.</h2>
          <p className="intro">
            Secure your place at the most prestigious Model United Nations
            conference. Limited delegate spots are available.
          </p>
          <a
            className="button"
            href={EXTERNAL_LINKS.registrationForm}
            target="_blank"
            rel="noopener noreferrer"
          >
            Register Now
          </a>
          <p className="contact-fee-note">
            Day 1 free
            <br />
            ₹99 for the remaining days
          </p>
          <div className="contact-grid">
            <div className="contact-item">
              <a href={EXTERNAL_LINKS.email}>
                ✉ {EXTERNAL_LINKS.emailDisplay}
              </a>
            </div>
            <div className="contact-item">
              <a
                href={EXTERNAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                💬 WhatsApp: {EXTERNAL_LINKS.whatsappDisplay}
              </a>
            </div>
            <div className="contact-item">
              <a
                href={EXTERNAL_LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
              >
                🎧 Join our Discord
              </a>
            </div>
            <div className="contact-item">
              <a href="#brochure" onClick={handleOpenBrochure}>
                📄 Delegate Handbook
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div>
          <strong className="gold">THE GLOBAL DIPLOMATIC SUMMIT</strong>
          <br />
          100% Student-Led • 100% Remote
        </div>
        <div className="socials">
          <a href="#home">Facebook</a>
          <a href="#home">Twitter</a>
          <a href="#home">Instagram</a>
          <a href="#home">LinkedIn</a>
        </div>
        <div>© 2026 GDS. All rights reserved.</div>
      </footer>

      <BrochureViewer
        isOpen={isBrochureOpen}
        onClose={() => setIsBrochureOpen(false)}
      />
    </>
  );
}
