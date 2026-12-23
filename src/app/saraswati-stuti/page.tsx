import StotraRouteEntry from '@/components/StotraRouteEntry';
import { getStotraMetadata } from '@/lib/stotras';

export const metadata = getStotraMetadata('saraswati-stuti');

export default function SaraswatiStutiPage() {
  return <StotraRouteEntry slug="saraswati-stuti" />;
}
