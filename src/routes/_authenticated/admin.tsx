import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";

import { Logo } from "@/components/site/Logo";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/admin")({
  beforeLoad: async ({ context }) => {
    const { data, error } = await supabase.rpc("has_role", {
      _user_id: context.user.id,
      _role: "admin",
    });
    if (error) throw new Error("Your access could not be checked. Please try again.");
    return { isAdmin: data === true };
  },
  head: () => ({
    meta: [{ title: "Admin — Aadorique" }, { name: "robots", content: "noindex" }],
  }),
  component: AdminLayout,
});

const tab =
  "ui-label inline-flex min-h-11 items-center border-b-2 border-transparent text-[11px] text-cream/75 transition-colors hover:text-blush data-[status=active]:border-blush data-[status=active]:text-blush";

function AdminLayout() {
  const { isAdmin, user } = Route.useRouteContext();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const signOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  };

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <header className="bg-maroon text-cream">
        <div className="container-site flex flex-wrap items-center gap-x-8 gap-y-1 py-3">
          <Link to="/admin" aria-label="Admin home" className="inline-flex min-h-11 items-center">
            <Logo className="h-6" />
          </Link>
          {isAdmin ? (
            <nav aria-label="Admin" className="flex gap-7">
              <Link to="/admin" activeOptions={{ exact: true }} className={tab}>
                Products
              </Link>
              <Link to="/admin/orders" className={tab}>
                Orders
              </Link>
            </nav>
          ) : null}
          <div className="ml-auto flex items-center gap-5 text-[13px]">
            <Link to="/" className="text-cream/75 underline underline-offset-4 hover:text-blush">
              View store
            </Link>
            <button
              type="button"
              onClick={() => void signOut()}
              className="ui-label min-h-11 text-[11px] hover:text-blush"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      {isAdmin ? (
        <div className="container-site flex-1 py-8 lg:py-12">
          <Outlet />
        </div>
      ) : (
        <section className="container-site flex flex-1 flex-col items-center justify-center py-16 text-center">
          <h1 className="h-section">No admin access.</h1>
          <p className="mt-5 max-w-[44ch] text-muted-foreground">
            You are signed in as {user.email}, which is not the shop's admin account. Sign out and
            sign in with the admin email.
          </p>
        </section>
      )}
    </div>
  );
}
