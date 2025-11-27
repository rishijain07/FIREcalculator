# Real Life FIRE Calculator

A modern, philosophical approach to Financial Independence, Retire Early (FIRE). This application goes beyond just the numbers, using AI to analyze your ideal post-retirement routine and provide personalized insights.

## Features

*   **FIRE Calculator**: Calculate your FIRE number based on monthly expenses, current age, and withdrawal rates.
*   **Inflation Adjustment**: Automatically accounts for inflation to give you a realistic target.
*   **AI Routine Analysis**: Uses Google's Gemini AI to analyze your "ideal day" and offer philosophical feedback on your retirement plans.
*   **Secure Architecture**: Uses Netlify Functions (Serverless) to protect your API keys.

## Tech Stack

*   **Frontend**: React, Vite, Tailwind CSS
*   **Backend**: Netlify Functions (Serverless Node.js)
*   **AI**: Google Gemini API
*   **Styling**: Custom CSS + Tailwind

## Getting Started

### Prerequisites

*   Node.js installed on your machine.
*   A Google Gemini API Key (Get one [here](https://aistudio.google.com/app/apikey)).
*   Netlify CLI (optional, but recommended for local dev): `npm install -g netlify-cli`

### Installation

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Environment Setup**
    *   Create a `.env` file in the root directory.
    *   Add your Gemini API key:
        ```env
        API_KEY=your_actual_api_key_here
        ```

### Running Locally

Start the development server with Netlify Dev (this runs both the frontend and the serverless functions):

```bash
npm run dev
```

*   **App**: http://localhost:8888 (or whatever port Netlify assigns)

## Deployment to Netlify

1.  **Push to GitHub**: Make sure your project is pushed to a GitHub repository.
2.  **Connect to Netlify**:
    *   Log in to Netlify and click "Add new site" -> "Import from Git".
    *   Select your repository.
3.  **Configure Build**:
    *   **Build Command**: `npm run build`
    *   **Publish Directory**: `dist`
    *   (Netlify should detect these automatically from `netlify.toml`)
4.  **Add Environment Variables**:
    *   In Netlify Site Settings -> Environment Variables, add:
        *   Key: `API_KEY`
        *   Value: `your_gemini_api_key`
5.  **Deploy**: Click "Deploy Site".

## Deployment to Other Platforms

**Important:** This project uses a serverless backend to protect your API key. It is **not** a static site.

*   **Vercel**: You must migrate the logic from `netlify/functions/analyze.js` to a Vercel Serverless Function (e.g., `api/analyze.js`).
*   **Render / Railway / Heroku**: You must restore a standard Node.js server (like Express) to handle the API requests.
*   **GitHub Pages**: **NOT SUPPORTED** because it cannot host the secure backend logic needed for the API key.

## Security Note

The backend logic resides in `netlify/functions/analyze.js`. This serverless function acts as a secure proxy, adding your API key to requests before sending them to Google. Your API key is never exposed to the client-side browser.
