import { Reveal } from "@/components/site/Reveal";

export function BrandLine() {
  return (
    <section className="container-site section-y">
      <Reveal className="mx-auto max-w-[760px] text-center">
        <p className="eyebrow">Aadorique</p>
        <p className="mt-6 font-serif text-[clamp(28px,6.4vw,48px)] leading-[1.18] font-medium">
          Soft silhouettes for women who love quiet luxury and <em>a little drama.</em>
        </p>
      </Reveal>
    </section>
  );
}
