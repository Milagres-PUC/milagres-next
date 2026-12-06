import { Metadata } from 'next';
import { PageHeading, CardGrid, InfoCard, CallToAction, EmptyNote } from '@/components/pages/PageParts';
import { combos, clubs, programmes, rules } from '@/data/college';

export const metadata: Metadata = { title: 'Academic Calendar | Milagres PU College' };

export default function CalendarPage() {
  return (
    <div className="container section-padding">
      <PageHeading title="Programmes 2026–27" />
      <CardGrid min={300}>
        {programmes.map((m) => (
          <InfoCard key={m.month} title={m.month}>
            <ul style={{ paddingLeft: '1.1rem' }}>{m.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </InfoCard>
        ))}
      </CardGrid>
    </div>
  );
}
