<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->
- Google Maps address lookups (autocomplete, details, reverse geocode) run only in signed-in server functions in src/lib/maps.functions.ts via the connector gateway — billable calls must never be public or browser-side.

- Orders are stored in the Lovable Cloud database table `public.orders` (guest checkout inserts with the anon key under RLS INSERT policies); do not reintroduce hardcoded fallback credentials or a differently-named table.
- Product-card marketing labels are explicit optional product metadata rendered with semantic theme tokens; avoid scarcity claims unless stock data supports them.
