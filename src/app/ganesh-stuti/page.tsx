import StotraRouteEntry from '@/components/StotraRouteEntry';
import { getStotraMetadata } from '@/lib/stotras';

export const metadata = getStotraMetadata('ganesh-stuti');

export default function GaneshStutiPage() {
  return <StotraRouteEntry slug="ganesh-stuti" />;
}
