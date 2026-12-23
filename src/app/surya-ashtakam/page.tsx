import StotraRouteEntry from '@/components/StotraRouteEntry';
import { getStotraMetadata } from '@/lib/stotras';

export const metadata = getStotraMetadata('surya-ashtakam');

export default function SuryaAshtakamPage() {
  return <StotraRouteEntry slug="surya-ashtakam" />;
}
