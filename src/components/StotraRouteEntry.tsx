import JsonLd from '@/components/JsonLd';
import StotraPageClient from '@/components/StotraPageClient';
import { generateStotraSchema } from '@/lib/seo';
import { STOTRAS_BY_SLUG, StotraDocument } from '@/lib/stotras';

interface StotraRouteEntryProps {
  slug: StotraDocument['slug'];
}

export default function StotraRouteEntry({ slug }: StotraRouteEntryProps) {
  const stotra = STOTRAS_BY_SLUG[slug];
  const schema = generateStotraSchema({
    title: stotra.metaTitle,
    description: stotra.metaDescription,
    path: stotra.href,
  });

  return (
    <>
      <JsonLd data={schema} />
      <StotraPageClient slug={slug} />
    </>
  );
}
