export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Orbs sutis */}
      <div
        className="absolute -top-28 -right-20 h-[420px] w-[420px] rounded-full opacity-25 blur-3xl max-md:hidden"
        style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-[38%] -left-24 h-[380px] w-[380px] rounded-full opacity-20 blur-3xl max-md:hidden"
        style={{ background: 'radial-gradient(circle, var(--accent-2) 0%, transparent 70%)' }}
      />

      {/* Grid blueprint discreto */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at center, color-mix(in srgb, var(--accent) 22%, transparent) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse 85% 75% at 50% 30%, #000 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 30%, #000 30%, transparent 100%)',
        }}
      />
    </div>
  );
}
