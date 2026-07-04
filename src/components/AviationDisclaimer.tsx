import { aviationDisclaimer } from '../config/siteData';

export default function AviationDisclaimer() {
  return (
    <aside className="aviation-disclaimer" role="note">
      <div className="aviation-disclaimer-label">
        <span aria-hidden="true">⚠</span> DISCLAIMER
      </div>
      <p className="aviation-disclaimer-text">{aviationDisclaimer}</p>
    </aside>
  );
}
