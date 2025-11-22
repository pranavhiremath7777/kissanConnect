# Deployment Guide for Krishi Direct

## Option 1: Cloud Hosting (Recommended)

The easiest way to host your Next.js application is using **Vercel** (the creators of Next.js).
    ```bash
    npm run build
    ```
    This creates an optimized production build in the `.next` folder.

2.  **Start the server:**
    ```bash
    npm start
    ```
    The app will be available at `http://localhost:3000`.

## Option 3: Static Export (Optional)

If you want to host on a static server (like Apache or Nginx) without Node.js:

1.  Update `next.config.js` to include `output: 'export'`.
2.  Run `npm run build`.
3.  The `out` folder will contain static HTML/CSS/JS files.
    *(Note: Some dynamic features like Image Optimization or API routes might require configuration)*.
