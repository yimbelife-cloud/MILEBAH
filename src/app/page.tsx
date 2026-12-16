export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="ambient-glow" aria-hidden="true" />
      <section className="site-container relative z-10 flex min-h-screen flex-col justify-center py-24">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-violet">
          MILEBAH · Social media marketing & management
        </p>
        <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-7xl">
          A stronger foundation for your brand on social media.
        </h1>
        <p className="mt-7 max-w-xl text-base leading-8 text-[var(--mb-muted)]">
          The design system is in place. The approved hero and full experience
          will be built in the next implementation stage.
        </p>
      </section>
    </main>
  );
}
