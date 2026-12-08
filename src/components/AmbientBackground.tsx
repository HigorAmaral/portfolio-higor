export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Grid Suíço arquitetônico de 4 colunas */}
      <div className="grid h-full w-full grid-cols-4 px-4 sm:px-8 lg:px-12">
        <div className="border-l border-[var(--line)] opacity-45" />
        <div className="border-l border-[var(--line)] opacity-35" />
        <div className="border-l border-[var(--line)] opacity-35" />
        <div className="border-x border-[var(--line)] opacity-45" />
      </div>
    </div>
  );
}
