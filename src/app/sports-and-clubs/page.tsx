import { Metadata } from 'next';
import { PageHeading, CardGrid, InfoCard, CallToAction, EmptyNote } from '@/components/pages/PageParts';
import { combos, clubs, programmes, rules } from '@/data/college';

export const metadata: Metadata = { title: 'Sports and Clubs | Milagres PU College' };

export default function SportsPage() {
  return (
    <div className="container section-padding">
      <PageHeading title="Sports and Clubs" intro="Sports, games and extra-curricular activities through clubs and associations." />
      <CardGrid>{clubs.map((c) => <InfoCard key={c.title} title={c.title}>{c.text}</InfoCard>)}</CardGrid>
    </div>
  );
}
