import { createFileRoute } from "@tanstack/react-router";

import { Banners } from "@/components/home/Banners";
import { ContactBand } from "@/components/home/ContactBand";
import { FeaturedProduct } from "@/components/home/FeaturedProduct";
import { Hero } from "@/components/home/Hero";
import { Journal } from "@/components/home/Journal";
import { ProductsSection } from "@/components/home/ProductsSection";
import { Promises } from "@/components/home/Promises";
import { Story } from "@/components/home/Story";
import { Testimonials } from "@/components/home/Testimonials";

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
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <ProductsSection />
      <Banners />
      <Story />
      <FeaturedProduct />
      <Testimonials />
      <Journal />
      <Promises />
      <ContactBand />
    </>
  );
}
