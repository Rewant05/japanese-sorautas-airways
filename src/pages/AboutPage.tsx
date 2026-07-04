import { aboutData, siteInfo, fictionDisclaimer } from '../config/siteData';
import FlightPathStrip from '../components/FlightPathStrip';

export default function AboutPage() {
  return (
    <main className="about-page">
      <div className="container">
        <div className="about-hero">
          <h1 className="about-hero-title">私たちについて</h1>
          <p className="about-hero-subtitle">
            {siteInfo.name}は、日本の地方と人をやさしくつなぐ架空の地域航空ブランドです。
            移動そのものが旅のはじまりになる、そんな体験を提案しています。
          </p>
        </div>

        <div className="about-sections">
          <section className="about-section">
            <h2 className="about-section-title">{aboutData.philosophy.title}</h2>
            <p className="about-section-content">{aboutData.philosophy.content}</p>
          </section>

          <section className="about-section">
            <h2 className="about-section-title">{aboutData.regionalFocus.title}</h2>
            <p className="about-section-content">{aboutData.regionalFocus.content}</p>
          </section>

          <section className="about-section">
            <h2 className="about-section-title">{aboutData.calmTravel.title}</h2>
            <p className="about-section-content">{aboutData.calmTravel.content}</p>
          </section>

          <section className="about-section">
            <h2 className="about-section-title">{aboutData.accessibility.title}</h2>
            <p className="about-section-content">{aboutData.accessibility.content}</p>
          </section>
        </div>

        {/* Fiction Disclaimer */}
        <div className="aviation-disclaimer" style={{ marginBottom: '3rem' }}>
          <div className="aviation-disclaimer-label">
            <span aria-hidden="true">ℹ️</span> ブランドについて
          </div>
          <p className="aviation-disclaimer-text">
            {fictionDisclaimer}
          </p>
        </div>
      </div>

      <FlightPathStrip />
    </main>
  );
}
