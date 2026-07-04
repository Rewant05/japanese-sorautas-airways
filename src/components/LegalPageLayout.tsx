import type { LegalSection } from '../config/siteData';

interface LegalPageLayoutProps {
  title: string;
  updatedDate: string;
  sections: LegalSection[];
  children?: React.ReactNode;
}

export default function LegalPageLayout({ title, updatedDate, sections, children }: LegalPageLayoutProps) {
  return (
    <main className="legal-page">
      <div className="container">
        <h1 className="legal-page-title">{title}</h1>
        <p className="legal-page-updated">最終更新日: {updatedDate}</p>

        {sections.map((section, i) => (
          <section className="legal-section" key={i}>
            <h2 className="legal-section-title">{section.title}</h2>
            <div className="legal-section-content">{section.content}</div>
          </section>
        ))}

        {children}
      </div>
    </main>
  );
}
