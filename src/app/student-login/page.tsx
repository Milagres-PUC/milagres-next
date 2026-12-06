import { Metadata } from 'next';
import { PageHeading, CardGrid, InfoCard } from '@/components/pages/PageParts';
import { college } from '@/data/college';

export const metadata: Metadata = { title: 'Student Login | Milagres PU College' };

export default function StudentLoginPage() {
  return (
    <div className="container section-padding">
      <PageHeading title="Student Login" intro="Students sign in to the college portal from here." />
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        {college.loginUrl ? (
          <a href={college.loginUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Go to student login</a>
        ) : (
          <p style={{ padding: '1.5rem', background: '#f7f8fb', borderRadius: 12, color: '#666' }}>The student portal link will be added here soon. For help, call the office on {college.phones[0]}.</p>
        )}
      </div>
      <CardGrid>
        <InfoCard title="Need help?">Forgot your details or cannot sign in? Ask your class guide or call the office.</InfoCard>
        <InfoCard title="Parents">Parents can read the <a href="/rules" style={{ color: 'var(--primary-dark-blue)', fontWeight: 700 }}>rules and regulations</a>.</InfoCard>
      </CardGrid>
    </div>
  );
}
