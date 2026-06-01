# BMO Chatbot Frontend

A beautiful, interactive BMO (Adventure Time) chatbot frontend built with React, Vite, TypeScript, and Anime.js. It features voice synthesis (text-to-speech), voice recognition (speech-to-text), dynamic PNG-based emotion faces, a custom audio waveform visualizer screen, and character bobbing/action animations.

## Features
- **Dynamic Face Moods:** Swaps BMO's face to high-quality PNGs representing `idle`, `happy`, `angry`, `excited`, and `speak` states.
- **Micro-Animations:** Character bobbing, arm waving, and shaking animations.
- **Voice Interactions:** Fully-integrated speech-to-text that updates the main chat field in real-time, plus text-to-speech responses with mouth-sync talking frames.
- **Boredom Detection:** BMO gets bored if inactive for 2 minutes and thinks about Finn and Jake in a thought bubble overlay.
- **Desktop/Mobile Responsive Layout:** Fits all screens with retro arcade vibes.

## Development Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment Variables:**
   Create a `.env` file at the root:
   ```env
   VITE_BACKEND_URL=http://localhost:8000
   ```
   *(Point `VITE_BACKEND_URL` to your FastAPI emotion model backend).*

3. **Start the local development server:**
   ```bash
   npm run dev
   ```

4. **Build the project:**
   ```bash
   npm run build
   ```

---

## Deploying to Vercel

The project includes a `vercel.json` routing configuration and is optimized for direct deployment on Vercel.

### Option 1: Vercel Dashboard (Recommended)
1. Push your code to a GitHub, GitLab, or Bitbucket repository.
2. Go to the [Vercel Dashboard](https://vercel.com/dashboard) and click **Add New** -> **Project**.
3. Import your repository.
4. Under **Build & Development Settings**, Vercel will automatically detect **Vite** as the framework:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build` (or `tsc -b && vite build`)
   - **Output Directory**: `dist`
5. Expand the **Environment Variables** section and add:
   - **Key**: `VITE_BACKEND_URL`
   - **Value**: `https://your-deployed-backend-url.com` (your hosted FastAPI backend URL)
6. Click **Deploy**.

### Option 2: Vercel CLI
1. Install the Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```
2. Log in and initialize the project:
   ```bash
   vercel
   ```
3. Set your production environment variable when prompted or via the Vercel dashboard.
4. Deploy to production:
   ```bash
   vercel --prod
   ```
