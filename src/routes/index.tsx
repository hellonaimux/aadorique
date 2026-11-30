import { createFileRoute } from "@tanstack/react-router";

import { BrandLine } from "@/components/home/BrandLine";
import { Hero } from "@/components/home/Hero";
import { MoodBento } from "@/components/home/MoodBento";
import { ProductsSection } from "@/components/home/ProductsSection";
import { SayHello } from "@/components/home/SayHello";
import { Story } from "@/components/home/Story";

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
      <BrandLine />
      <ProductsSection />
      <MoodBento />
      <Story />
      <SayHello />
    </>
  );
}
