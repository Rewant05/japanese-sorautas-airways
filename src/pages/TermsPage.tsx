import LegalPageLayout from '../components/LegalPageLayout';
import AviationDisclaimer from '../components/AviationDisclaimer';
import { termsSections } from '../config/siteData';

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="利用規約"
      updatedDate="2024年4月1日"
      sections={termsSections}
    >
      <AviationDisclaimer />
    </LegalPageLayout>
  );
}
