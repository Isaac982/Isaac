# Fornello — Premium Pizza Landing Page

A cinematic, conversion-focused landing page built with React, TypeScript,
Tailwind CSS, and GSAP ScrollTrigger. The hero features a pizza box video
whose playback is scrubbed frame-by-frame by scroll position (not autoplay).

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    hero/
      Hero.tsx              Two-column hero layout + headline/CTAs
      ScrollVideoStage.tsx  Presentational video "display case" frame
    menu/
      MenuSection.tsx       Menu grid with scroll-reveal
      PizzaCard.tsx         Individual pizza card
    story/
      StorySection.tsx      Brand story + stats
    layout/
      Header.tsx
      Footer.tsx
    ui/
      Button.tsx            Reusable primary/secondary button
  hooks/
    useScrollScrubVideo.ts  Core scroll-to-video-timeline binding logic
  data/
    menu.ts                 Menu content (edit this to change pizzas/prices)
  types/
    menu.ts
public/
  videos/
    pizza-box.mp4            The provided 10s pizza box animation
```

## How the scroll-scrubbed video works

`useScrollScrubVideo` (in `src/hooks/useScrollScrubVideo.ts`) is the reusable
piece that does the heavy lifting:

1. It waits for the video's `loadedmetadata` event so it knows the real
   duration (10s).
2. It creates a **pinned** GSAP `ScrollTrigger` on the hero section, with an
   `end` distance of `+=3200px` — this is how much scroll "room" the box-opening
   animation gets before the page continues to the next section. Increase this
   value for a slower, more deliberate reveal; decrease it for a snappier one.
3. On every scroll update, it maps `self.progress` (0 → 1) to
   `progress * video.duration`, giving a target time on the video's timeline.
4. A `requestAnimationFrame` loop lerps the video's actual `currentTime`
   toward that target every frame, which smooths out fast/jittery scroll
   input so the box doesn't visibly jump between frames.
5. Scrolling up naturally reverses the animation, since it's driven by
   absolute scroll progress rather than a one-directional timeline.

The video itself never calls `.play()` — it is `muted`, has no `autoplay` or
`loop` attributes, and its `currentTime` is only ever set programmatically.

## Customizing

- **Menu content**: edit `src/data/menu.ts`.
- **Copy/CTAs**: edit `src/components/hero/Hero.tsx`.
- **Colors/fonts**: edit the token definitions in `tailwind.config.js`.
- **Reveal timing for the box**: tweak `scrollDistance` and `smoothing` passed
  into `useScrollScrubVideo` inside `Hero.tsx`.
- **Video file**: swap `public/videos/pizza-box.mp4` for a new export — the
  hook automatically re-reads the new duration on load, no code changes needed
  as long as it stays roughly the same shape (closed → opening → revealed).
