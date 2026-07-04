import CabinExperienceCard from '../components/CabinExperienceCard';
import FlightPathStrip from '../components/FlightPathStrip';
import { cabinServices } from '../config/siteData';

export default function CabinPage() {
  return (
    <main>
      <div className="page-header">
        <div className="container">
          <h1 className="page-header-title">機内体験</h1>
          <p className="page-header-desc">
            短いフライトでも穏やかに過ごせる、空詩航空ならではの機内体験をご紹介します。
          </p>
        </div>
      </div>

      <FlightPathStrip />

      <section className="section">
        <div className="container">
          <div className="cabin-grid">
            {cabinServices.map((service, index) => (
              <CabinExperienceCard key={service.id} service={service} priority={index === 0} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
