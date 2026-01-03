---
description: Deploy Secreta App to Render
---

# Deploying Secreta to Render

Follow these steps to deploy your React application to Render.

## Prerequisites
- You have pushed your code to GitHub (which we just did!).
- You have a [Render account](https://render.com/).

## Steps

1.  **Log in to Render**
    - Go to your [Render Dashboard](https://dashboard.render.com/).

2.  **Create a New Static Site**
    - Click the **"New +"** button in the top right.
    - Select **"Static Site"**.

3.  **Connect GitHub**
    - If you haven't already, ensure your GitHub account is connected.
    - Search for your repository: `Biswas-Samrat/Secreta`
    - Click **"Connect"**.

4.  **Configure Build Settings**
    - **Name**: Choose a name (e.g., `secreta-restaurant`).
    - **Branch**: `main`
    - **Root Directory**: `frontend` (Important! Since your app is inside the frontend folder).
    - **Build Command**: `npm run build`
    - **Publish Directory**: `dist` (This is where Vite outputs the build).

5.  **Deploy**
    - Click **"Create Static Site"**.
    - Render will start building your app. You can verify the progress in the logs.

6.  **Visit Your Site**
    - Once the build finishes, Render will provide a URL (e.g., `https://secreta-restaurant.onrender.com`).
    - Click it to see your live website!

## Troubleshooting
- If the build fails saying it can't find `npm`, make sure the **Root Directory** is set to `frontend`.
- If styling is missing, ensure `dist` is the **Publish Directory**.
