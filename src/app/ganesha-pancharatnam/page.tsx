import StotraRouteEntry from '@/components/StotraRouteEntry';
import { getStotraMetadata } from '@/lib/stotras';

export const metadata = getStotraMetadata('ganesha-pancharatnam');

export default function GaneshaPancharatnamPage() {
  return <StotraRouteEntry slug="ganesha-pancharatnam" />;
}
