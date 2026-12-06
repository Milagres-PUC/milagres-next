import { Metadata } from 'next';
import { PageHeading, EmptyNote } from '@/components/pages/PageParts';

export const metadata: Metadata = { title: 'Newsletters | Milagres PU College' };

export default function NewslettersPage() {
  return (
    <div className="container section-padding">
      <PageHeading title="Newsletters" />
      <EmptyNote>Newsletters will be shared here. Please check back soon.</EmptyNote>
    </div>
  );
}
