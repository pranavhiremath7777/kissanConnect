# 🚀 Deployment Guide for KisanConnect

## Option 1: Vercel (Recommended for Next.js)
The easiest way to deploy your Next.js application is to use the [Vercel Platform](https://vercel.com/new).

1.  **Push your code to GitHub/GitLab/Bitbucket.**
2.  **Sign up for Vercel** (you can use your GitHub account).
3.  **Import your repository** in Vercel.
4.  Vercel will automatically detect that it's a Next.js app.
5.  Click **Deploy**.
6.  Your app will be live at `https://your-project-name.vercel.app`.

## Option 2: Local Network Hosting
To access the app from other devices (like your phone) on the same Wi-Fi:

1.  Find your computer's IP address:
    *   Open Command Prompt and type `ipconfig`.
    *   Look for **IPv4 Address** (e.g., `192.168.1.5`).
2.  Run the server with the host flag:
    ```bash
    npm run dev -- -H 0.0.0.0
    ```
3.  On your phone, visit: `http://192.168.1.5:3000` (replace with your IP).

## Option 3: Netlify
1.  Push code to GitHub.
2.  Log in to Netlify and "New site from Git".
3.  Build command: `npm run build`
4.  Publish directory: `.next` (or follow Netlify's Next.js plugin instructions).

## Option 4: Production Build (Local)
For better performance locally:
1.  Build the app:
    ```bash
    npm run build
    ```
2.  Start the production server:
    ```bash
    npm start
    ```
