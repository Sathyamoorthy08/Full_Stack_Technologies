
# Full_Stack_Technologies
Full stack technologies course and observations

# Full Stack Technologies Practical Record

A lightweight, responsive digital practical record for the Full Stack Technologies college subject. It presents student details, a table of contents, and a complete observation for Experiment 01.

## Technologies

- React and React Router DOM
- Vite
- JavaScript, HTML5, and CSS3
- Lucide React icons

## Features

- Centralized student and academic year configuration in `src/data/student.js`
- Experiment list data in `src/data/experiments.js`
- Table of contents and observation routes (`/` and `/experiment/1`)
- Detailed installation/configuration steps, official resources, commands, examples, expected results, and architecture diagram
- Responsive layout, accessible navigation, print button, and print-friendly styling
- Vercel rewrite for direct route access and refresh

## Requirements

Install a current Node.js LTS release (npm is included with the standard installer).

## Install and run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173/`.

## Build

```bash
npm run build
npm run preview
```

Vite writes the production site to `dist/`.

## Add an experiment

Add an object to `src/data/experiments.js` with a unique `number`, `title`, `description`, and `route`. The table of contents renders these entries automatically. Add a matching React route in `src/App.jsx` and an observation page component under `src/pages/` for the new route. The table of contents does not link to entries that are absent from the data array.

Update the student name, roll number, department, batch, and especially `academicYear` in `src/data/student.js` when needed.

## Deploy to Vercel

1. Create a GitHub repository and push this project (commands below).
2. Sign in to Vercel with GitHub and import the repository.
3. Select the Vite framework preset.
4. Use build command `npm run build` and output directory `dist`.
5. Deploy, then open the generated URL and test `/` and `/experiment/1`, including a direct refresh on the experiment route.

The included `vercel.json` rewrites application routes to `index.html` for React Router.

## Push to GitHub

Create an empty GitHub repository, then run these commands from the project folder. Replace the placeholder with the URL of the repository you created:

```bash
git add .
git commit -m "Initial commit - Full Stack Technologies Practical Record"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

No GitHub username or remote URL is stored in this project.
