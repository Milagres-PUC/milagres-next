import { Metadata } from 'next';
import { PageHeading, CardGrid, InfoCard, CallToAction, EmptyNote } from '@/components/pages/PageParts';
import { college } from '@/data/college';

export const metadata: Metadata = { title: 'Results | Milagres PU College' };

export default function ResultsPage() {
  return (
    <div className="container section-padding" style={{ textAlign: 'center' }}>
      <PageHeading title="Our Results" />
      <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 220, height: 220, borderRadius: '50%', background: 'var(--primary-dark-blue)', border: '8px solid var(--primary-yellow)', boxShadow: '0 10px 30px rgba(0,0,0,0.18)' }}>
        <span style={{ color: '#fff', fontSize: '3.4rem', fontWeight: 800 }}>98%</span>
      </div>
      <p style={{ marginTop: '1.5rem', fontSize: '1.2rem', fontWeight: 600, color: 'var(--primary-dark-blue)' }}>II PU Board Examination Result, 2025–26</p>
      <p style={{ marginTop: '0.5rem', color: '#666' }}>Excellent results in the Karnataka board examinations.</p>
    </div>
  );
}
