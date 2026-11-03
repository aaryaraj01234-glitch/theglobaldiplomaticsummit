import { HERO_LOGO_IMAGE, HERO_PILLS } from '../data/summitData';

export function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="blob b1"></div>
      <div className="blob b2"></div>
      <div className="blob b3"></div>
      <div className="paperclip pc1"></div>
      <div className="paperclip pc2"></div>
      <div className="hero-content">
        <div className="eyebrow">100% Student-Led • 100% Remote</div>
        <h1>
          Global <span>Diplomatic</span> Summit
        </h1>
        <p>
          Where young minds meet global affairs — a student-led space for
          diplomacy, debate, negotiation and leadership.
        </p>
        <div className="pills">
          {HERO_PILLS.map((pill) => (
            <div key={pill} className="pill">
              {pill}
            </div>
          ))}
        </div>
      </div>
      <div className="hero-card">
        <div className="tape"></div>
        <img
          src={HERO_LOGO_IMAGE}
          alt="Global Diplomatic Summit logo"
        />
        <p>Your voice belongs at the table.</p>
      </div>
    </section>
  );
}
