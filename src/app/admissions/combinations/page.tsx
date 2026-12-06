import { Metadata } from 'next';
import { PageHeading, CardGrid, InfoCard, CallToAction, EmptyNote } from '@/components/pages/PageParts';
import { college, combos } from '@/data/college';

export const metadata: Metadata = { title: 'Combinations | Milagres PU College' };

function Group({ stream, note }: { stream: 'Science' | 'Commerce'; note: string }) {
  return (
    <section style={{ marginBottom: '3rem' }}>
      <h2 style={{ color: 'var(--primary-dark-blue)', marginBottom: '0.4rem' }}>{stream}</h2>
      <p style={{ color: '#666', marginBottom: '1.5rem' }}>{note}</p>
      <CardGrid min={240}>
        {combos.filter((c) => c.stream === stream).map((c) => (
          <InfoCard key={c.code} title={c.code}>
            <ul style={{ paddingLeft: '1.1rem' }}>{c.subjects.map((s) => <li key={s}>{s}</li>)}</ul>
          </InfoCard>
        ))}
      </CardGrid>
    </section>
  );
}

export default function CombinationsPage() {
  return (
    <div className="container section-padding">
      <PageHeading title="Combinations" intro="Choose a combination for 1st PU (Class 11) and 2nd PU (Class 12)." />
      <Group stream="Science" note="New from the 2027–28 admissions: PCMB and PCMC." />
      <Group stream="Commerce" note="Four combinations. CA coaching classes are available." />
      <CallToAction text="Ready to apply?" href={college.admissionForm} label="Open Admission Form" external />
    </div>
  );
}
