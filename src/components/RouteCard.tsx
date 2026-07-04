import type { RouteData } from '../config/siteData';
import { Link } from '../router/SimpleRouter';
import { cardImageSizes, getJpegSrcSet } from '../utils/responsiveImage';

interface RouteCardProps {
  route: RouteData;
  priority?: boolean;
}

export default function RouteCard({ route, priority = false }: RouteCardProps) {
  const imagePriority = priority
    ? { fetchPriority: 'high' as const, loading: 'eager' as const }
    : { fetchPriority: 'auto' as const, loading: 'lazy' as const };

  return (
    <article className="route-card">
      <div className="route-card-image">
        <img
          src={route.image}
          alt={`${route.origin}から${route.destination}への路線イメージ`}
          width={1024}
          height={1024}
          srcSet={getJpegSrcSet(route.image)}
          sizes={cardImageSizes}
          decoding={priority ? 'sync' : 'async'}
          {...imagePriority}
        />
        <span className="route-card-image-badge">{route.region}</span>
      </div>

      <div className="route-card-body">
        <div className="route-card-header">
          <div className="route-card-cities">
            <span className="route-card-city">{route.origin}</span>
            <span className="route-card-arrow" aria-hidden="true">→</span>
            <span className="route-card-city">{route.destination}</span>
          </div>
          <span className="route-card-badge">{route.flightCode}</span>
        </div>

        <p className="route-card-mood">「{route.flightMood}」</p>

        <div className="route-card-meta">
          <div className="route-card-meta-item">
            <span className="route-card-meta-label">飛行時間</span>
            <span>{route.duration}</span>
          </div>
          <div className="route-card-meta-item">
            <span className="route-card-meta-label">おすすめ</span>
            <span>{route.season}</span>
          </div>
          <div className="route-card-meta-item">
            <span className="route-card-meta-label">見どころ</span>
            <span>{route.highlight}</span>
          </div>
          <div className="route-card-meta-item">
            <span className="route-card-meta-label">空港情報</span>
            <span>{route.airportNote}</span>
          </div>
          <div className="route-card-meta-item">
            <span className="route-card-meta-label">旅のコツ</span>
            <span>{route.travelTip}</span>
          </div>
        </div>

        <Link to="/contact" className="route-card-cta">
          路線について問い合わせる →
        </Link>
      </div>
    </article>
  );
}
