# Updating the site for a release

Every Nexis release touches three files here. Nothing else needs editing.

## Checklist

1. **Version.** `lib/content.ts` → `SITE.fallbackVersion` (shown until the GitHub API answers).
2. **What's new.** `lib/whats-new.ts`:
   - Set `releases` to the last two versions, oldest first (`["1.34", "1.35"]`).
   - Add a card per headline feature, newest first. Drop cards older than those two releases.
   - Keep the grid even. Per row of 6 columns: `wide` (4) + `small` (2), or three `small`. A `tall` card fills 2 columns over 2 rows.
3. **Numbers.** `lib/content.ts` → `NUMBERS`, if a count changed (providers, platforms).
4. **Footage**, only if the UI changed visibly. Record at 60 fps (README, Footage), replace the files in `public/media/`, keep the names.
5. **Wiki first.** Every card's `href` should point at a wiki page that already exists for the release.
6. **Check.** `npm run build`, then `npm run dev` and scroll the whole page at desktop and phone widths.
7. **No em dashes.** `grep -rnP "\x{2014}" app components lib` prints nothing.

## Card template

```ts
{
  version: "1.35",
  title: "Short headline",             // 2 to 5 words
  body: "One plain sentence a first-time visitor understands.",
  href: `${WIKI}/features/…/`,
  size: "small",                        // "wide" | "tall" | "small"
  visual: { kind: "none" },
},
```

## Visuals

| `kind` | Fields | Shows |
|---|---|---|
| `number` | `value` | A big chrome number in the corner |
| `image` | `src` (no extension), `alt`, `position` | A still from `public/media/<src>.{avif,webp}` |
| `codes` | `codes`, `caption` | Monospace codes ticking past |
| `search` | `query`, `result`, `where` | A search box that types the query and shows the hit |
| `bars` | | A rising bar chart |
| `none` | | Text only |

A new kind is a branch in `CardVisual` in `components/site/whats-new.tsx` plus a variant in the `Visual` type.

## Writing the body

- Say what the visitor gets, not how it was built.
- No internal names a newcomer would not know (preference keys, crate names, ticket numbers).
- One sentence. No em dashes.
