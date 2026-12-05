import { landingMetadata, TranslatedLanding } from "@/components/TranslatedPages";

export const metadata = landingMetadata("zh");

export default function Page() {
  return <TranslatedLanding lang="zh" />;
}
