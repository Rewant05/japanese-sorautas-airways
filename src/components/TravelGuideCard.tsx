import type { TravelGuide } from '../config/siteData';

interface TravelGuideCardProps {
  guide: TravelGuide;
}

export default function TravelGuideCard({ guide }: TravelGuideCardProps) {
  return (
    <article className="guide-card">
      <h3 className="guide-card-title">{guide.title}</h3>

      <div className="guide-checklist">
        {guide.checklist.map((item, i) => (
          <div className="guide-checklist-item" key={i}>
            {item}
          </div>
        ))}
      </div>

      <div className="guide-tip">
        <div className="guide-tip-label">💡 初心者向けヒント</div>
        {guide.beginnerTip}
      </div>

      <div className="guide-caution">
        <div className="guide-caution-label">⚠ 注意事項</div>
        {guide.cautionNote}
      </div>

      <p className="guide-cta-prompt">{guide.ctaPrompt}</p>
    </article>
  );
}
