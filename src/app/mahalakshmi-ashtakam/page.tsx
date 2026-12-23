import StotraRouteEntry from '@/components/StotraRouteEntry';
import { getStotraMetadata } from '@/lib/stotras';

export const metadata = getStotraMetadata('mahalakshmi-ashtakam');

export default function MahalakshmiAshtakamPage() {
  return <StotraRouteEntry slug="mahalakshmi-ashtakam" />;
}
