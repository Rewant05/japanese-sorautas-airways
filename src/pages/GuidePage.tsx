import TravelGuideCard from '../components/TravelGuideCard';
import FlightPathStrip from '../components/FlightPathStrip';
import { travelGuides } from '../config/siteData';

export default function GuidePage() {
  return (
    <main>
      <div className="page-header">
        <div className="container">
          <h1 className="page-header-title">旅のガイド</h1>
          <p className="page-header-desc">
            はじめての空の旅でも安心。搭乗前の準備から到着後の移動まで、丁寧にご案内します。
          </p>
        </div>
      </div>

      <FlightPathStrip />

      <section className="section">
        <div className="container">
          <div className="guide-grid">
            {travelGuides.map((guide) => (
              <TravelGuideCard key={guide.id} guide={guide} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
