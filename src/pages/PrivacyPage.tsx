import LegalPageLayout from '../components/LegalPageLayout';
import { privacyPolicySections, siteInfo } from '../config/siteData';

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      title="プライバシーポリシー"
      updatedDate="2024年4月1日"
      sections={privacyPolicySections}
    >
      <div className="aviation-disclaimer" style={{ marginTop: '2rem' }}>
        <div className="aviation-disclaimer-label">
          <span aria-hidden="true">ℹ️</span> 運営者情報
        </div>
        <p className="aviation-disclaimer-text">
          {siteInfo.companyName} / {siteInfo.address} / {siteInfo.email}
        </p>
      </div>
    </LegalPageLayout>
  );
}
