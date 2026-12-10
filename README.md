# UI Clone & Review Gen

A client-side React + TypeScript + Vite application for building **synthetic UI review mockups**. It includes eight preview layouts, local sample generation, optional Gemini structured generation, IndexedDB persistence, JSON backup/restore, and PNG export.

> **Important:** Generated entries are fictional prototype content. The preview carries a synthetic-content notice. Do not present generated entries as genuine customer reviews, endorsements, or verified purchases, and do not use this tool to fabricate evidence of real customer experiences.

## Requirements

- Node.js 20.19+ (or a current supported LTS release)
- npm 10+

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. The app saves project state in browser IndexedDB (`idb-keyval`). No database or application server is required.

## Production build

```bash
npm run build
npm run preview
```

The static production output is written to `dist/`.

## Deploy to GitHub and Vercel

1. Create a new GitHub repository.
2. From this folder, run:

   ```bash
   git init
   git add .
   git commit -m "Initial UI Clone & Review Gen app"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
   git push -u origin main
   ```

3. In Vercel, choose **Add New → Project**, import the GitHub repository, and keep the detected Vite settings:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
4. Deploy. `vercel.json` includes the SPA rewrite for refresh-safe routing.

## Gemini API (optional)

Open **API Settings**, paste a Gemini API key, and select a model. The key is stored locally in this browser's IndexedDB. Generation uses Google's Gemini REST `generateContent` endpoint with JSON response schema. If the key is missing, the network is unavailable, or Gemini fails, the app falls back to local synthetic generation.

**Security note:** This is a fully client-side app. A key entered in the browser is accessible to that browser's user and can be exposed through browser tooling. Use a personal key only on a trusted device. Do not embed a shared/team production key in a static client application. If shared credentials or access control are required, a server-side proxy is necessary and would no longer be a 100% client-only architecture.

## Data and privacy

- Project state is stored locally using IndexedDB.
- JSON export includes project settings, template definitions, comments, and custom HTML/CSS. For safety, the API key is excluded from exported backups.
- JSON import replaces the current in-browser project state.
- PNG export uses `html-to-image`. External images may be omitted when their host blocks cross-origin access; local uploads are recommended for reliable exports.
- Custom HTML is sanitized with DOMPurify before rendering. Script execution and inline event handlers are not supported.

## Included templates

- Amazon US Product Review
- Shopee / Local Marketplace Review
- YouTube Comment Thread
- Reddit Discussion Thread
- Trustpilot Service Review
- X Reply / Quote Feed
- Blog / Tech Article Reader Comments
- Custom HTML + Slot Mapper

## Reference-matched review layouts

The `Amazon US Product Review` and `Tokopedia / Marketplace ID` templates now use dedicated page layouts based on the supplied visual references:

- Amazon: dark-green shopping header and sub-navigation, left customer-review column, right product details/rating distribution panel, and warm footer.
- Tokopedia: promo strip and marketplace header, product navigation, buyer-rating summary, left review filters, center buyer-media/review list, and right quantity/checkout panel.

Both layouts remain connected to the project data. Use **Inline Edit** to edit visible copy, **Generate Comments** to create synthetic sample entries, and the media upload controls to attach local images. The Tokopedia template keeps the existing `shopee-id-review` internal ID for compatibility with existing saved project backups.

All generated reviews are synthetic demonstration content and should not be presented as genuine customer testimonials.
