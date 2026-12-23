import StotraRouteEntry from '@/components/StotraRouteEntry';
import { getStotraMetadata } from '@/lib/stotras';

export const metadata = getStotraMetadata('shiva-panchakshara-stotram');

export default function ShivaPanchaksharaStotramPage() {
  return <StotraRouteEntry slug="shiva-panchakshara-stotram" />;
}
