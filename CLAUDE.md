# CLAUDE.md

Non-obvious gotchas for this repo.

## The page works without JavaScript, then the script takes over

`app/page.tsx` sends every story, open. A script in the head of `app/layout.tsx` sets
`data-mode` on `<html>` before the first paint, and CSS keyed on it closes the stories.
`app/story/scroll.ts` then moves things by writing styles directly. React renders once
and must stay out of the per-frame work: no state updates while scrolling.

## The scroll

- All the math is in `app/story/math.ts`, has no DOM, and is tested with `pnpm test`.
- Never measure with `innerHeight`. The iOS address bar changes it mid-scroll, which made the mockup snap.
  Use the `svh` and `lvh` rulers in `scroll.ts`.
- Closed stories use `hidden="until-found"` so find-in-page can reach them. They have no height
  while hidden, so `measure()` unhides them first.

## The line

- One pen draws everything: hello, the joints and the objects share one distance in `line.ts`, so no piece
  can start before the one before it is finished. Keep it that way when adding a shape.
- It never reads the page while scrolling. `scroll.ts` hands it positions it already worked out.

## The cards

In `app/cards/`, the invisible tiles are the real links and the metal cards are pictures of them, hidden from
screen readers. On touch, the first tap opens and the second follows the link.
