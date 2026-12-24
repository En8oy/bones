import { LegalPage } from '@/components/legal-page';
import { PRIVACY, PRIVACY_INTRO } from '@/content/legal';

export default function PrivacyScreen() {
  return <LegalPage intro={PRIVACY_INTRO} sections={PRIVACY} />;
}
