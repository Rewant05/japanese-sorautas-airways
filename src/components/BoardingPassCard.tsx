import { Link } from '../router/SimpleRouter';
import type { RouteData } from '../config/siteData';

interface BoardingPassCardProps {
  route: RouteData;
}

export default function BoardingPassCard({ route }: BoardingPassCardProps) {
  return (
    <Link to="/routes" className="route-finder-card" aria-label={`${route.origin}から${route.destination}への路線`}>
      <div className="route-finder-cities">
        <span className="route-finder-code">{route.origin}</span>
        <span className="route-finder-plane" aria-hidden="true">✈</span>
        <span className="route-finder-code">{route.destination}</span>
      </div>
      <div className="route-finder-info">
        {route.flightCode} · {route.duration} · {route.region}
      </div>
    </Link>
  );
}
