# Resume Analyzer — Frontend Setup

This is the full Next.js website version — a proper, professional frontend connected to your live backend at `https://resume-analyzer-backend-n3qp.onrender.com`.

## 1. Unzip and open in VS Code
Unzip this to `~/Desktop/resume-analyzer-frontend/` and open that folder in VS Code.

## 2. Install dependencies
In the VS Code terminal:
```bash
cd resume-analyzer-frontend
npm install
```
This takes 1-2 minutes.

## 3. Run it locally
```bash
npm run dev
```
Open **http://localhost:3000** in your browser. You should see the full styled site — upload a resume and test it end-to-end (it talks to your live Render backend automatically).

## 4. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: Next.js frontend for resume analyzer"
```
Then create a **new** GitHub repo (e.g. `resume-analyzer-frontend`) the same way you did for the backend, and push:
```bash
git remote add origin https://github.com/Mohsin2106/resume-analyzer-frontend.git
git branch -M main
git push -u origin main
```

## 5. Deploy live on Vercel
1. Go to **vercel.com** → sign up/log in with GitHub
2. Click **"Add New" → "Project"**
3. Import your `resume-analyzer-frontend` repo
4. Vercel auto-detects Next.js — no config changes needed
5. Under **Environment Variables**, add:
   - Key: `NEXT_PUBLIC_API_URL`
   - Value: `https://resume-analyzer-backend-n3qp.onrender.com`
6. Click **Deploy**

In about a minute you'll get a live URL like `resume-analyzer-frontend.vercel.app` — that's your final, real, shareable link for your resume.

## Troubleshooting
- **"command not found: npm"** → Node.js isn't installed or not in PATH; reinstall from nodejs.org
- **Blank page / fonts don't load locally** → normal in some sandboxed environments; it will look correct once deployed on Vercel
- **"Failed to fetch" when uploading** → the backend free tier sleeps after inactivity; first request can take ~50 seconds to wake it up
