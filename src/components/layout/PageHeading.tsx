export function PageHeading({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-10">
      {eyebrow && (
        <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-stone">{eyebrow}</p>
      )}
      <h1 className="mt-2 font-display text-4xl font-extrabold uppercase leading-none sm:text-6xl">{title}</h1>
      {children}
    </div>
  );
}
