# Reethu Shetty: Portfolio

React, TypeScript and Tailwind CSS. esbuild bundles it, and the page is pre-rendered for search engines.

## Run it
Install Node.js 22 or later, then in this folder:

    npm install
    npm run dev        # http://localhost:5173, refresh after saving
    npm run build      # production site in dist/
    npm run typecheck

## Before you publish
1. **Resume:** replace `public/Reethu_Shetty_Resume.pdf` (currently a placeholder) with your real PDF, same file name.
2. **Repository links:** fill `repo` for each project in `src/data/content.ts`.
3. **Screenshots:** add images to `public/projects/` and set `screenshot`, e.g. `./projects/agent.png`. Remove private data from them first.
4. **Contact form:** get a free key at https://web3forms.com, copy `.env.example` to `.env` and set `WEB3FORMS_KEY`. Without a key the form opens the visitor's email app. After adding it, send yourself a test message.
5. **Check the wording:** the About text and project summaries were written from your brief. Certification issuers that were not given are left blank.

## Deploy
**Vercel:** push to a GitHub repository, import it at vercel.com, choose framework "Other", build command `npm run build`, output directory `dist`. Add `WEB3FORMS_KEY` under Environment Variables and deploy.

**Netlify:** import the repository, build command `npm run build`, publish directory `dist`, add the same variable.

**Manual:** run `npm run build` and upload the contents of `dist/` to any static host (for example Netlify Drop or GitHub Pages).

## Structure
    src/data/content.ts   all text and links
    src/components/       Nav, Hero, Projects, Contact, shared UI
    src/App.tsx           remaining sections and case study routing
    src/styles.css        theme colours and animations
    scripts/build.mjs     build and local server
