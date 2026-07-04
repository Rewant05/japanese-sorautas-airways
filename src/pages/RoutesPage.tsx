import RouteCard from '../components/RouteCard';
import AviationDisclaimer from '../components/AviationDisclaimer';
import FlightPathStrip from '../components/FlightPathStrip';
import { routes } from '../config/siteData';

export default function RoutesPage() {
  return (
    <main>
      <div className="page-header">
        <div className="container">
          <h1 className="page-header-title">路線ガイド</h1>
          <p className="page-header-desc">
            空詩航空がつなぐ日本各地の地方路線。それぞれの路線には、その土地ならではの魅力と物語があります。
          </p>
        </div>
      </div>

      <FlightPathStrip />

      <section className="section">
        <div className="container">
          <div className="routes-grid">
            {routes.map((route, index) => (
              <RouteCard key={route.id} route={route} priority={index === 0} />
            ))}
          </div>

          <AviationDisclaimer />
        </div>
      </section>
    </main>
  );
}
