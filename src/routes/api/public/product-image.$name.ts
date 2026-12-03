import { createFileRoute } from "@tanstack/react-router";

const FILE_NAME = /^[a-f0-9-]{36}\.(jpg|jpeg|png|webp)$/;

// Serves a product photo. Photos are public shop content; the storage bucket itself stays
// private, so this route hands out read access to exactly one validated file name at a time.
export const Route = createFileRoute("/api/public/product-image/$name")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        if (!FILE_NAME.test(params.name)) return new Response("Not found", { status: 404 });

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data, error } = await supabaseAdmin.storage
          .from("product-images")
          .createSignedUrl(params.name, 60);
        if (error || !data) return new Response("Not found", { status: 404 });

        const file = await fetch(data.signedUrl);
        if (!file.ok || !file.body) return new Response("Not found", { status: 404 });

        return new Response(file.body, {
          headers: {
            "Content-Type": file.headers.get("Content-Type") ?? "application/octet-stream",
            // File names are unique and never reused, so the photo can be cached for good.
            "Cache-Control": "public, max-age=31536000, immutable",
          },
        });
      },
    },
  },
});
