import { Metadata } from 'next';
import { PageHeading, CallToAction } from '@/components/pages/PageParts';
import { college } from '@/data/college';

export const metadata: Metadata = { title: 'Alumni | Milagres PU College' };

export default function AlumniPage() {
  return (
    <div className="container section-padding">
      <PageHeading title="Alumni" intro="Studied here? Stay in touch with your college." />
      <CallToAction text={`Write to us at ${college.email}`} href={`mailto:${college.email}`} label="Email the college" external />
    </div>
  );
}
