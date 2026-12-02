# Bharat Basmati

React frontend for the Bharat Basmati website. The current pages are a launch-stage shell; page content and the Spring Boot backend will be added in later steps.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
```

## Project structure

```text
src/
  components/
    header/       Site header and navigation
    footer/       Site footer and support links
    home/
      hero/       Home hero copy, image card, and layout
      discover/   “Discover our rice” section
      media/      Single-slide image and video carousel
    icons/        Shared interface icons
    pages/        Reusable page placeholder
    shared/       Shared typography and button styles
  data/
    homeMedia.js  Home carousel content
    siteRoutes.js Navigation labels and page placeholder copy
```

Brand artwork lives in `public/brand/`; product photography and future video files belong in `public/media/`.

## Adding carousel media

Add each item to `src/data/homeMedia.js`. Image items use `type: 'image'` and an `src` path under `public/`. Video items use `type: 'video'` and a `src` such as `/media/field-story.mp4`; `MediaCard` will show native playback controls when a source is present. Items without a video source appear as “Film coming soon” cards.
