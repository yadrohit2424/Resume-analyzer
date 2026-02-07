# Deployment Guide for Resume Analyzer

This guide explains how to deploy the Resume Analyzer application from scratch.

## Project Structure
- **Frontend**: React (Vite) - Deployed to **Vercel**
- **Backend**: Node.js (Express) - Deployed to **Render**

## 1. Backend Deployment (Render)

1.  Push your code to **GitHub**.
2.  Go to [Render Dashboard](https://dashboard.render.com/).
3.  Click **New +** -> **Web Service**.
4.  Connect your GitHub repository.
5.  **Settings**:
    - **Root Directory**: `backend`
    - **Build Command**: `npm install`
    - **Start Command**: `node server.js`
6.  **Environment Variables** (Add these in the "Environment" tab):
    - `GEMINI_API_KEY`: Your Google Gemini API Key.
    - `PORT`: `5000` (Render usually sets this automatically, but good to have).
    - **Important**: Make sure your repo is public or grant Render access.
7.  **Deploy**.
8.  **Copy the Backend URL** (e.g., `https://your-app-name.onrender.com`). You will need this for the frontend.

## 2. Frontend Deployment (Vercel)

1.  Go to [Vercel Dashboard](https://vercel.com/dashboard).
2.  Click **Add New...** -> **Project**.
3.  Import your GitHub repository.
4.  **Settings**:
    - **Framework Preset**: Vite
    - **Root Directory**: `frontend` (Click "Edit" next to Root Directory and select the `frontend` folder).
5.  **Environment Variables**:
    - Look for the section titled **Environment Variables**. It is often **collapsed by default**. Click to expand it.
    - **Name**: `VITE_API_BASE_URL`
    - **Value**: `https://resume-analyzer-9qj0.onrender.com` (Do NOT include a trailing slash `/`).
    - Click **Add**.
6.  **Deploy**.

## 3. Verification

- Open your Vercel deployment URL.
- Upload a resume and click "Analyze".
- It should successfully connect to the Render backend and show results.

## Local Development

To run the project locally:

1.  **Backend**:
    ```bash
    cd backend
    npm run dev
    ```
2.  **Frontend**:
    ```bash
    cd frontend
    # ensure .env exists with VITE_API_BASE_URL=http://localhost:5000
    npm run dev
    ```
