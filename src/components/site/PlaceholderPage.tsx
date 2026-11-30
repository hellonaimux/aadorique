type PlaceholderPageProps = {
  eyebrow: string;
  title: string;
};

export function PlaceholderPage({ eyebrow, title }: PlaceholderPageProps) {
  return (
    <section className="container-site section-y flex min-h-[60svh] flex-col items-center justify-center text-center">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="h-section mt-5">{title}</h1>
      <p className="mt-5 text-muted-foreground">Coming next.</p>
    </section>
  );
}
