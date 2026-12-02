import { createFileRoute, Link, type ErrorComponentProps } from "@tanstack/react-router";

import { Banners } from "@/components/home/Banners";
import { ContactBand } from "@/components/home/ContactBand";
import { FeaturedProduct } from "@/components/home/FeaturedProduct";
import { Hero } from "@/components/home/Hero";
import { ProductsSection } from "@/components/home/ProductsSection";
import { Promises } from "@/components/home/Promises";
import { Story } from "@/components/home/Story";
import { Testimonials } from "@/components/home/Testimonials";
import { storeProductsQuery } from "@/lib/store-products";

const title = "Aadorique — made to be adored.";
const description =
  "Aadorique is a small women's clothing label from Dhaka. Small-batch pieces, locally sourced and aesthetically served.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(storeProductsQuery),
  component: Index,
  errorComponent: HomeError,
  notFoundComponent: HomeNotFound,
});

function HomeError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <section className="container-site section-y flex min-h-[60svh] flex-col items-center justify-center text-center">
      <h1 className="h-section">This page didn't load.</h1>
      <a href="/" className="btn btn-solid mt-8">
        Try again
      </a>
    </section>
  );
}

function HomeNotFound() {
  return (
    <section className="container-site section-y flex min-h-[60svh] flex-col items-center justify-center text-center">
      <h1 className="h-section">Page not found.</h1>
      <Link to="/" className="btn btn-solid mt-8">
        Go home
      </Link>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />
      <ProductsSection />
      <Banners />
      <Story />
      <FeaturedProduct />
      <Testimonials />
      <Promises />
      <ContactBand />
    </>
  );
}
