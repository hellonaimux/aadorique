import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useCallback, useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { AnnouncementBar } from "../components/site/AnnouncementBar";
import { LaunchNotice } from "../components/site/LaunchNotice";
import { site } from "../config/site";
import { SiteFooter } from "../components/site/SiteFooter";
import { SiteHeader } from "../components/site/SiteHeader";
import { WhatsAppFab } from "../components/site/WhatsAppFab";
import { Toaster } from "../components/ui/sonner";
import { supabase } from "../integrations/supabase/client";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { storeProductsQuery } from "../lib/store-products";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#4A0A10" },
      { title: "Aadorique — made to be adored." },
      {
        name: "description",
        content:
          "Aadorique is a small women's clothing label from Dhaka. Locally sourced, aesthetically served.",
      },
      { name: "author", content: "Aadorique" },
      { property: "og:title", content: "Aadorique — made to be adored." },
      {
        property: "og:description",
        content:
          "Aadorique is a small women's clothing label from Dhaka. Locally sourced, aesthetically served.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "preconnect", href: "https://api.fontshare.com" },
      { rel: "preconnect", href: "https://cdn.fontshare.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://api.fontshare.com/v2/css?f[]=general-sans@1&display=swap",
      },
    ],
  }),
  // The footer lists the store's products on every page; a failed read just leaves the list empty.
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(storeProductsQuery).catch(() => []),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

// The admin panel and its sign-in pages have their own frame, without the store's header and footer.
function isAdminPath(pathname: string): boolean {
  return pathname.startsWith("/admin") || pathname === "/auth" || pathname === "/reset-password";
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const bare = isAdminPath(pathname);
  // Open on every arrival; closing it lasts until the page is loaded again.
  const [noticeOpen, setNoticeOpen] = useState<boolean>(site.launchNotice.enabled);
  const closeNotice = useCallback(() => setNoticeOpen(false), []);
  const showNotice = noticeOpen && !bare;

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      void router.invalidate();
      if (event !== "SIGNED_OUT") void queryClient.invalidateQueries();
    });
    return () => data.subscription.unsubscribe();
  }, [router, queryClient]);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <div inert={showNotice}>
        <div className="flex min-h-screen flex-col">
          {bare ? null : <AnnouncementBar />}
          {bare ? null : <SiteHeader />}
          <main className="flex flex-1 flex-col">
            <Outlet />
          </main>
          {bare ? null : <SiteFooter />}
        </div>
        {bare ? null : <WhatsAppFab />}
      </div>
      {showNotice ? <LaunchNotice onClose={closeNotice} /> : null}
      <Toaster position="top-center" />
    </QueryClientProvider>
  );
}
