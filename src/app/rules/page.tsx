import { Metadata } from 'next';
import { PageHeading, CardGrid, InfoCard, CallToAction, EmptyNote } from '@/components/pages/PageParts';
import { rules } from '@/data/college';

export const metadata: Metadata = { title: 'Rules and Regulations | Milagres PU College' };

export default function RulesPage() {
  return (
    <div className="container section-padding">
      <PageHeading title="Rules and Regulations" intro="From the 2026 parent-teacher meeting. Please read these with your child." />
      <CardGrid>{rules.map((r) => <InfoCard key={r.title} title={r.title}>{r.text}</InfoCard>)}</CardGrid>
    </div>
  );
}
