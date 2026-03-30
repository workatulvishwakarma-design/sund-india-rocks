export default function SectionLabel({ children, className, light }: { children: React.ReactNode; className?: string; light?: boolean }) {
  return (
    <div className={className} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
      <div style={{ width: 32, height: 2, backgroundColor: light ? 'var(--color-maroon)' : 'var(--color-maroon)' }} />
      <span className="text-label" style={{ color: light ? 'var(--color-stone-200)' : undefined }}>{children}</span>
    </div>
  );
}
