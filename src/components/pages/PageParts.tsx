import Link from 'next/link';
import type { ReactNode } from 'react';

export function PageHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <>
      <h1 className="section-title">{title}</h1>
      {intro && <p style={{ maxWidth: 800, margin: '0 auto 2.5rem', textAlign: 'center', color: '#555', lineHeight: 1.7 }}>{intro}</p>}
    </>
  );
}

export function CardGrid({ children, min = 280 }: { children: ReactNode; min?: number }) {
  return <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))`, gap: '1.5rem' }}>{children}</div>;
}

export function InfoCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div style={{ background: '#fff', borderRadius: 12, padding: '1.5rem', boxShadow: '0 4px 14px rgba(0,0,0,0.08)', borderTop: '4px solid var(--primary-yellow)' }}>
      <h3 style={{ color: 'var(--primary-dark-blue)', marginBottom: '0.6rem' }}>{title}</h3>
      <div style={{ color: '#555', lineHeight: 1.7 }}>{children}</div>
    </div>
  );
}

export function CallToAction({ text, href, label, external }: { text: string; href: string; label: string; external?: boolean }) {
  const props = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <div style={{ marginTop: '3rem', background: 'var(--primary-dark-blue)', color: '#fff', padding: '2rem', borderRadius: 16, textAlign: 'center' }}>
      <p style={{ marginBottom: '1.2rem', opacity: 0.95 }}>{text}</p>
      {external ? <a href={href} {...props} className="btn btn-primary">{label}</a> : <Link href={href} className="btn btn-primary">{label}</Link>}
    </div>
  );
}

export function EmptyNote({ children }: { children: ReactNode }) {
  return <p style={{ textAlign: 'center', padding: '2.5rem 1rem', background: '#f7f8fb', borderRadius: 12, color: '#666' }}>{children}</p>;
}
