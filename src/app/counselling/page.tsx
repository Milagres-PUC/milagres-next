import { Metadata } from 'next';
import { PageHeading, CardGrid, InfoCard, CallToAction, EmptyNote } from '@/components/pages/PageParts';
import { college } from '@/data/college';

export const metadata: Metadata = { title: 'Counselling | Milagres PU College' };

export default function CounsellingPage() {
  return (
    <div className="container section-padding">
      <PageHeading title="Counselling and Guidance" />
      <CardGrid>
        <InfoCard title="In-campus counselling">Counselling by qualified persons.</InfoCard>
        <InfoCard title="Career guidance">Guidance by professionals, including a Career Guidance Programme in October.</InfoCard>
        <InfoCard title="Remedial classes">Extra help for slow learners.</InfoCard>
      </CardGrid>
      <CallToAction text={`To meet the counsellor, please contact the office on ${college.phones[0]}.`} href="/contact-us" label="Contact the office" />
    </div>
  );
}
