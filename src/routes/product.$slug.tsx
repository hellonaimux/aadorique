import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/site/PlaceholderPage";
import { storeProductsQuery } from "@/lib/store-products";

export const Route = createFileRoute("/product/$slug")({
  loader: async ({ params, context }) => {
    const products = await context.queryClient.ensureQueryData(storeProductsQuery);
    const product = products.find((item) => item.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Piece — Aadorique" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.product.name} — Aadorique`;
    const description = `${loaderData.product.name}. ${loaderData.product.tagline} A small-batch piece from Aadorique, Dhaka.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: ProductNotFound,
  errorComponent: ProductError,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  return <PlaceholderPage eyebrow={product.tagline} title={product.name} />;
}

function ProductNotFound() {
  return (
    <section className="container-site section-y flex min-h-[60svh] flex-col items-center justify-center text-center">
      <p className="eyebrow">Not found</p>
      <h1 className="h-section mt-5">
        This piece <em>isn't here.</em>
      </h1>
      <Link to="/" hash="the-edit" className="btn btn-solid mt-8">
        Shop the edit
      </Link>
    </section>
  );
}

function ProductError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <section className="container-site section-y flex min-h-[60svh] flex-col items-center justify-center text-center">
      <h1 className="h-section">This page didn't load.</h1>
      <Link to="/" className="btn btn-solid mt-8">
        Go home
      </Link>
    </section>
  );
}
