export function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg">
      <div className="absolute inset-0 editorial-grid opacity-80" />
      <div className="absolute inset-x-0 top-0 h-[50vh] bg-[radial-gradient(ellipse_at_75%_0%,rgba(86,88,216,0.06),transparent_60%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[40vh] bg-[radial-gradient(ellipse_at_20%_100%,rgba(199,243,107,0.12),transparent_55%)]" />
    </div>
  );
}
