<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Routing is TanStack Router file routes in `src/routes/`; the header, footer and floating WhatsApp button wrap `<Outlet />` in `__root.tsx`. Why: the stack fixes the router, and every page shares the same frame.
- Every picture goes through `src/components/site/ImageSlot.tsx`; never add an `<img>` or image URL elsewhere. Why: slots keep their shape so the owner's photos drop in without layout shift.
- Products live only in `src/data/products.ts` and pages read from it; one colour is one product. Why: the catalogue must grow without redesign, and product and checkout pages reuse the same data.
- The homepage products layout comes from `getProductLayout(count)`. Why: one rule decides editorial versus grid.
- Contact details and social links live only in `src/config/site.ts`; build WhatsApp links with `whatsappLink()`. Why: the owner edits them in one place.
- Homepage photos, banners, testimonials and journal cards are driven by `src/data/home.ts`; the notice bar text lives in `src/config/site.ts`. Why: the owner edits content in data files, not components.
- Homepage text that sits on a photo switches colour on whether the slot has a `src`. Why: it must stay readable on the empty slot and on a real photo.
- Order buttons build their WhatsApp text with `orderMessage()` from `src/data/products.ts`. Why: one tested rule for what the shop receives.
- The logo is the inline SVG in `src/components/site/Logo.tsx`, coloured through its `tone` prop. Why: one wordmark serves every background.
- Colours, fonts, buttons (`btn`, `btn-solid`, `btn-outline`) and type styles (`eyebrow`, `h-display`, `h-section`, `ui-label`) are tokens and utilities in `src/styles.css`. Why: components stay free of hard-coded colours.
- The arrival "work in progress" overlay is `src/components/site/LaunchNotice.tsx`, rendered in `__root.tsx` and switched by `site.launchNotice.enabled` in `src/config/site.ts`. Why: one flag turns it off on launch day.
