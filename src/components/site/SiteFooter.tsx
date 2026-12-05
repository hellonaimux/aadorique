import { useQuery } from "@tanstack/react-query";
import { Link, getRouteApi } from "@tanstack/react-router";

import { site, whatsappLink } from "@/config/site";
import { storeProductsQuery } from "@/lib/store-products";

import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./icons";
import { Logo } from "./Logo";

const heading = "ui-label text-blush";
const footerLink =
  "inline-flex min-h-10 items-center text-[14px] text-cream/80 transition-colors duration-300 hover:text-blush";
const social =
  "inline-flex size-11 items-center justify-center border border-blush/25 text-blush transition-colors duration-300 hover:bg-blush hover:text-maroon-950";

const rootRoute = getRouteApi("__root__");

export function SiteFooter() {
  // Start from what the server sent so the first paint matches, then stay fresh.
  const initialData = rootRoute.useLoaderData();
  const { data: products } = useQuery({ ...storeProductsQuery, initialData });

  return (
    <footer className="bg-maroon text-cream">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12 lg:py-20">
        <div>
          <Logo className="h-8" />
          <p className="mt-4 font-serif text-xl italic text-blush">{site.tagline}</p>
          <p className="mt-4 max-w-[30ch] text-[14px] text-cream/75">
            A small women's clothing label from Dhaka. Locally sourced, aesthetically served.
          </p>
        </div>

        <nav aria-label="Shop">
          <h2 className={heading}>Shop</h2>
          <ul className="mt-4">
            <li>
              <Link to="/shop" className={footerLink}>
                The first edit
              </Link>
            </li>
            {products.map((product) => (
              <li key={product.id}>
                <Link to="/product/$slug" params={{ slug: product.slug }} className={footerLink}>
                  {product.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="About">
          <h2 className={heading}>About</h2>
          <ul className="mt-4">
            <li>
              <Link to="/" hash="story" className={footerLink}>
                Our story
              </Link>
            </li>
            <li>
              <Link to="/contact" className={footerLink}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className={heading}>Follow us</h2>
          <div className="mt-5 flex gap-3">
            <a href={site.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram" className={social}>
              <InstagramIcon />
            </a>
            <a href={site.facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook" className={social}>
              <FacebookIcon />
            </a>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="WhatsApp" className={social}>
              <WhatsAppIcon />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-blush/15">
        <p className="container-site py-6 pr-20 text-[12px] tracking-[0.08em] text-cream/60">
          © {site.brandName} · {site.city}
        </p>
      </div>
    </footer>
  );
}
