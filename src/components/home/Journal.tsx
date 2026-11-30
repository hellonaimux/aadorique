import { Link } from "@tanstack/react-router";

import { ImageSlot } from "@/components/site/ImageSlot";
import { Reveal } from "@/components/site/Reveal";
import { journal } from "@/data/home";

export function Journal() {
  if (journal.length === 0) return null;

  return (
    <section id="journal" aria-labelledby="journal-title">
      <div className="container-site section-y">
        <Reveal className="text-center">
          <p className="eyebrow">From the journal</p>
          <h2 id="journal-title" className="h-section mt-4">
            Notes, <em>softly kept</em>
          </h2>
        </Reveal>

        <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3 lg:mt-16 lg:gap-x-10">
          {journal.map((post) => (
            <li key={post.title}>
              <Reveal>
                <Link to="/journal" className="group/post block">
                  <ImageSlot aspect="4/5" label={post.category} src={post.src} alt={post.alt} />
                  <p className="eyebrow mt-5 text-[10px]">{post.category}</p>
                  <h3 className="mt-2 font-serif text-[26px] leading-[1.15] font-medium underline-offset-[6px] group-hover/post:underline">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-[14px] text-muted-foreground">{post.excerpt}</p>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
