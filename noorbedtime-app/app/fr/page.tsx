import { landingMetadata, TranslatedLanding } from "@/components/TranslatedPages";

export const metadata = landingMetadata("fr");

export default function Page() {
  return <TranslatedLanding lang="fr" />;
}
