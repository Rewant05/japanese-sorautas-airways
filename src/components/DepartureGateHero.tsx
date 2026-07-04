import { Link } from '../router/SimpleRouter';
import { departureRoutes, siteInfo } from '../config/criticalData';

export default function DepartureGateHero() {
  const displayRoutes = departureRoutes;

  return (
    <section className="hero" aria-label="空詩航空 メインビジュアル">
      {/* Terminal Status Bar */}
      <div className="hero-status-bar">
        <div className="container">
          <div className="status-bar-left">
            <span className="status-item">
              <span className="status-dot" aria-hidden="true" />
              TERMINAL 1
            </span>
            <span className="status-item">
              <span className="status-dot coral" aria-hidden="true" />
              {siteInfo.nameRomanized.toUpperCase()}
            </span>
          </div>
          <div className="status-bar-right">
            <span className="status-item">
              <span className="status-dot yellow" aria-hidden="true" />
              REGIONAL FLIGHTS
            </span>
            <span className="status-item">
              GATE INFO
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container hero-content">
        <div className="hero-left">
          <h1 className="hero-headline">
            次の空の旅を、もっと静かに、<br />もっと心地よく。
          </h1>
          <p className="hero-subtext">
            {siteInfo.description}
          </p>
          <div className="hero-ctas">
            <Link to="/routes" className="hero-cta-primary">
              ✈ 路線を見る
            </Link>
            <Link to="/cabin" className="hero-cta-secondary">
              ☁ 機内体験を知る
            </Link>
          </div>

          {/* Departure Board */}
          <div className="departure-board" role="table" aria-label="出発案内板">
            <div className="departure-board-header" role="row">
              <span role="columnheader">TIME</span>
              <span role="columnheader">FROM</span>
              <span role="columnheader">TO</span>
              <span role="columnheader">FLIGHT</span>
              <span role="columnheader">GATE</span>
            </div>
            {displayRoutes.map((route) => (
              <div className="departure-row" key={route.id} role="row">
                <span className="departure-cell time" role="cell">{route.departureTime}</span>
                <span className="departure-cell" role="cell">{route.origin}</span>
                <span className="departure-cell" role="cell">{route.destination}</span>
                <span className="departure-cell flight-code" role="cell">{route.flightCode}</span>
                <span
                  className={`departure-cell ${
                    route.status === '搭乗中'
                      ? 'status-boarding'
                      : route.status === '準備中'
                      ? 'status-preparing'
                      : 'status-ontime'
                  }`}
                  role="cell"
                >
                  {route.gate}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Boarding Pass Card */}
        <div className="boarding-pass" aria-label="搭乗券イメージ">
          <div className="boarding-pass-header">
            <span className="boarding-pass-airline">{siteInfo.nameRomanized.toUpperCase()}</span>
            <span className="boarding-pass-class">REGIONAL</span>
          </div>
          <div className="boarding-pass-route">
            <div className="boarding-pass-city">
              <div className="boarding-pass-city-code">TYO</div>
              <div className="boarding-pass-city-name">東京</div>
            </div>
            <div className="boarding-pass-flight-line">
              <span className="boarding-pass-plane-icon" aria-hidden="true">✈</span>
            </div>
            <div className="boarding-pass-city">
              <div className="boarding-pass-city-code">HKD</div>
              <div className="boarding-pass-city-name">函館</div>
            </div>
          </div>
          <div className="boarding-pass-details">
            <div>
              <div className="boarding-pass-detail-label">FLIGHT</div>
              <div className="boarding-pass-detail-value">SA-101</div>
            </div>
            <div>
              <div className="boarding-pass-detail-label">GATE</div>
              <div className="boarding-pass-detail-value">A2</div>
            </div>
            <div>
              <div className="boarding-pass-detail-label">DEPART</div>
              <div className="boarding-pass-detail-value">08:30</div>
            </div>
            <div>
              <div className="boarding-pass-detail-label">SEAT</div>
              <div className="boarding-pass-detail-value">12A</div>
            </div>
          </div>
        </div>
      </div>

      {/* Runway / Flight Path */}
      <div className="hero-runway container">
        <div className="runway-line">
          <div className="runway-lights" aria-hidden="true">
            {Array.from({ length: 9 }).map((_, i) => (
              <span className="runway-light" key={i} />
            ))}
          </div>
          <span className="flight-path-plane" aria-hidden="true">✈</span>
        </div>
      </div>
    </section>
  );
}
