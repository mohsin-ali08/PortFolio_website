## What changed

The full-width sticky topbar is gone. Navigation now belongs to the main content card, so the site reads as a single vCard: profile sidebar on the left, one bordered card on the right that owns its own nav.

- **Split `Navbar` into `DesktopNav` + `MobileNav`** so each mounts where it belongs. `DesktopNav` renders inside the content card; `MobileNav` stays at the layout root so it can remain pinned to the viewport.
- **`DesktopNav` is an attached corner tab** — absolutely positioned flush with the card's top and right edges, inheriting the card's 20px top-right radius and curving its bottom-left corner. It shrink-wraps to its links rather than spanning the card's width.
- **Shared active-route logic extracted** into a `useIsActive` hook instead of being duplicated across the two components.
- **`<main>` is now the card surface** (`card-surface relative`), with padding moved to an inner wrapper.
- **Logo dropped from the nav** — the profile sidebar already carries identity.

## Why

The topbar and the content card were two competing containers stacked on top of each other. Attaching the nav to the card removes that redundancy and matches the intended vCard reference design.

## Reviewer notes

- **`MobileNav` is unchanged behaviourally.** Its diff looks large only because it moved in the tree and got reindented — the markup and classes are identical. Worth reviewing with whitespace hidden.
- **The `md:pt-24` on the inner content wrapper is load-bearing.** `DesktopNav` is absolutely positioned and therefore out of flow, so without that top padding the home hero's `h1` collides with the nav. Verified no collision at both 1440px and 1024px viewports.
- **Breakpoint split:** `DesktopNav` is `hidden md:flex`, `MobileNav` is `md:hidden` — no viewport shows both or neither.
- `npx tsc --noEmit` passes clean, which also confirms nothing still imports the removed `Navbar` export.

## Not included

`.claude/launch.json` (a local dev-server config for the preview tooling) is intentionally left untracked rather than committed here.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
