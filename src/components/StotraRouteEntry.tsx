import JsonLd from '@/components/JsonLd';
import StotraPageClient from '@/components/StotraPageClient';
import { generateWebPageSchema } from '@/lib/seo';
import { STOTRAS_BY_SLUG, StotraDocument } from '@/lib/stotras';

interface StotraRouteEntryProps {
  slug: StotraDocument['slug'];
}

export default function StotraRouteEntry({ slug }: StotraRouteEntryProps) {
  const stotra = STOTRAS_BY_SLUG[slug];
  const schema = generateWebPageSchema(
    stotra.metaTitle,
    stotra.metaDescription,
    `https://baliastrology.com${stotra.href}`
  );

  return (
    <>
      <JsonLd data={schema} />
      <StotraPageClient slug={slug} />
    </>
  );
}
