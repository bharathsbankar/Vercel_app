# Simple Web Apps

This workspace contains two small static web demos built with HTML/CSS/JS:

- Stack-Demo — Visual Stack Operations
- Queue-Sim — Live Queue Display

How to run locally

Open the `index.html` file of either project in your browser, or serve the folder with a static server, for example:

```powershell
# from project root
npx http-server Stack-Demo -c-1
npx http-server "Queue-Sim" -c-1
```

Publish to GitHub and deploy to Vercel

1. Initialize git, commit and push to a new GitHub repo:

```powershell
git init
git add .
git commit -m "Add Stack-Demo and Queue-Sim demos"
gh repo create <your-username>/simple-web-demos --public --source=. --remote=origin
git push -u origin main
```

2. Deploy on Vercel: go to vercel.com, import the repository, and set build settings to "Framework: Other" (or static). Both folders are static — set the root to the folder you want to deploy (e.g. `Stack-Demo`).
