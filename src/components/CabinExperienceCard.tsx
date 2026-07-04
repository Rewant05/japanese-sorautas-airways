import type { CabinService } from '../config/siteData';
import { siteImages } from '../config/siteData';
import { cardImageSizes, getJpegSrcSet } from '../utils/responsiveImage';

interface CabinExperienceCardProps {
  service: CabinService;
  priority?: boolean;
}

const cabinImageMap: Record<string, string> = {
  seating: siteImages.cabinInterior,
  drinks: siteImages.cabinDrinks,
  scenery: siteImages.windowView,
  'regional-airport': siteImages.regionalAirport,
};

export default function CabinExperienceCard({ service, priority = false }: CabinExperienceCardProps) {
  const image = cabinImageMap[service.id];
  const imagePriority = priority
    ? { fetchPriority: 'high' as const, loading: 'eager' as const }
    : { fetchPriority: 'auto' as const, loading: 'lazy' as const };

  return (
    <article className="cabin-card">
      {image && (
        <div className="cabin-card-image">
          <img
            src={image}
            alt={`${service.name}のイメージ`}
            width={1024}
            height={1024}
            srcSet={getJpegSrcSet(image)}
            sizes={cardImageSizes}
            decoding={priority ? 'sync' : 'async'}
            {...imagePriority}
          />
        </div>
      )}
      <div className="cabin-card-icon" aria-hidden="true">{service.icon}</div>
      <h3 className="cabin-card-name">{service.name}</h3>
      <p className="cabin-card-description">{service.description}</p>
      <div className="cabin-card-notes">
        <div className="cabin-card-note">
          <span className="cabin-card-note-icon" aria-hidden="true">💆</span>
          <span>{service.comfortNote}</span>
        </div>
        <div className="cabin-card-note">
          <span className="cabin-card-note-icon" aria-hidden="true">♿</span>
          <span>{service.accessibilityNote}</span>
        </div>
        <div className="cabin-card-note">
          <span className="cabin-card-note-icon" aria-hidden="true">🛡️</span>
          <span>{service.safetyNote}</span>
        </div>
      </div>
    </article>
  );
}
