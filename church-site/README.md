# [Church Name] Website

A fast, modern church website built with [Astro](https://astro.build). This
README assumes **zero coding experience** — follow it top to bottom.

> **Status:** Phase 1 of 5 — design system, header, footer, and homepage.
> Other pages (About, Visit, Watch, Events, Ministries, Groups, Care, Give,
> Contact, Prayer) come in the next phases.

---

## If You Have Never Coded Before

Start here.

1. **Where the website files are.** Everything lives in the `src/` folder.
   Pages are in `src/pages/`, reusable pieces (header, footer, buttons) are
   in `src/components/`, and the color/font settings are in
   `src/styles/global.css`.
2. **Where images go.** Put image files in `public/images/`. Once a file is
   there, you can reference it as `/images/your-file.jpg` anywhere on the
   site.
3. **Where events are edited.** For now, open `src/data/events.ts` and
   edit the list at the top. A future phase moves this to a friendlier
   system.
4. **Where sermons are edited.** The "Latest Message" section is currently
   inside `src/pages/index.astro` — search for `LATEST MESSAGE`. A full
   sermon archive comes in Phase 2.
5. **Where ministry information is edited.** Open `src/data/ministries.ts`.
6. **How to preview changes.** Run the site locally (see "Run the Website
   on Your Computer" below) and your browser will update automatically as
   you edit and save files.
7. **How to publish changes.** Save your files, then follow "Publish Your
   Changes" below — it's three commands.

You do **not** need to understand how any of this code works to edit text,
swap images, or change colors. Just find the right file and change the
words between the quotation marks or between the tags.

---

## What's In This Project

```
public/               Images, icons, and the favicon — served as-is
src/
  components/          Reusable pieces: Header, Footer, Button, cards...
  layouts/             The page "frame" (Layout.astro) — header + footer
  pages/               Each file here becomes a page on the website
  data/                Simple lists that power homepage cards (events, etc.)
  styles/              global.css — all colors, fonts, and spacing live here
astro.config.mjs       Site-wide configuration (your domain name goes here)
package.json           The list of tools this project depends on
```

---

## 1. Install the Tools You Need (one-time setup)

You need **Node.js** — the program that runs this project on your
computer.

1. Go to <https://nodejs.org> and download the **LTS** version.
2. Install it like any other program (click through the installer).
3. To confirm it worked, open:
   - **Mac:** the "Terminal" app
   - **Windows:** "Command Prompt" or "PowerShell"

   and type:

   ```
   node -v
   ```

   You should see a version number like `v20.11.0`. If you see an error,
   restart your computer and try again.

---

## 2. Run the Website on Your Computer

1. Download this project folder to your computer (or clone it from GitHub
   — see below).
2. Open Terminal / Command Prompt.
3. Navigate into the project folder. For example:

   ```
   cd Downloads/church-website
   ```

4. Install the project's dependencies (only needed once, or after you pull
   new changes):

   ```
   npm install
   ```

5. Start the local preview server:

   ```
   npm run dev
   ```

6. Open your browser to the address shown in the terminal — usually
   <http://localhost:4321>. You'll see your website. Leave this running
   while you edit files; the page updates automatically when you save.

Press `Ctrl + C` in the terminal to stop the preview server when you're
done.

---

## 3. Put the Project on GitHub

GitHub stores your code online and is what Cloudflare will read from to
publish your site.

1. Create a free account at <https://github.com>.
2. Click **New repository**. Name it something like `church-website`.
   Keep it **Private** or **Public** — either works with Cloudflare Pages.
3. On your computer, inside the project folder, run:

   ```
   git init
   git add .
   git commit -m "Initial website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/church-website.git
   git push -u origin main
   ```

   (Replace `YOUR-USERNAME` with your actual GitHub username — GitHub
   shows you this exact command on your new repository's page.)

If `git` isn't recognized, install it from <https://git-scm.com> first.

### Publish Your Changes (every time after the first)

Whenever you edit a file and want it live:

```
git add .
git commit -m "Describe what you changed"
git push
```

Cloudflare will automatically rebuild and publish the site a minute or two
after you push (once connected — see below).

---

## 4. Connect GitHub to Cloudflare Pages

1. Go to <https://dash.cloudflare.com> and sign up or log in (free).
2. In the sidebar, go to **Workers & Pages** → **Create** → **Pages** →
   **Connect to Git**.
3. Choose your `church-website` repository and authorize Cloudflare to
   access it.
4. When asked for build settings, use:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Click **Save and Deploy**. Cloudflare will install dependencies, build
   the site, and give you a free `.pages.dev` link when it's done (usually
   1–2 minutes).

From now on, every time you `git push`, Cloudflare rebuilds and republishes
automatically.

---

## 5. Connect a Custom Domain

1. In your Cloudflare Pages project, go to **Custom domains** → **Set up a
   domain**.
2. Enter your domain (e.g. `gracechurch.org`).
3. If your domain's DNS is already on Cloudflare, it connects automatically.
   Otherwise, Cloudflare will show you a record to add at your domain
   registrar.
4. Wait a few minutes for it to activate — Cloudflare will show a green
   "Active" status when it's ready.

---

## Editing Content Quick Reference

| I want to change...        | Edit this file                          |
| --------------------------- | ---------------------------------------- |
| Colors                      | `src/styles/global.css` (top section)    |
| Church name / logo text     | `src/components/Header.astro`, `Footer.astro` |
| Homepage hero text          | `src/pages/index.astro` (`HERO` section) |
| Service times / address     | `src/pages/index.astro` (`SERVICE TIMES`) |
| Ministries list             | `src/data/ministries.ts`                 |
| Events list                 | `src/data/events.ts`                     |
| Stories / testimonials      | `src/data/stories.ts`                    |
| Navigation menu links       | `src/components/Header.astro`            |
| Footer links & address      | `src/components/Footer.astro`            |

All placeholder text is written in `[Brackets]` or clearly marked with a
"Placeholder" tag on the page — search the project for `[Church Name]` and
`[Church Tagline]` to find every spot that needs your real information.

---

## External Services (used later, not yet connected)

Per the project brief, this site avoids logins, databases, and custom
payment processing. A few features will eventually need an outside,
already-trusted service:

| Feature            | Service needed                          | Cost                | What you'll need to provide |
| ------------------- | ---------------------------------------- | -------------------- | ----------------------------- |
| Online giving       | A giving/donation platform (e.g. Pushpay, Tithe.ly, Planning Center Giving) | Usually a small % per transaction | Your church's account with that provider — the "Give Online" button links out to it |
| Contact / prayer forms | A form service (e.g. Formspree, Basin) so submissions email you without a custom server | Often free for low volume | An email address to receive submissions |
| Sermon video          | YouTube or Vimeo (site just embeds their player) | Free | A channel/account to upload messages to |

None of these are required to preview or deploy the site you have now —
they're only needed when those specific pages are built in later phases.

---

## What's Next (Phases 2–5)

1. **Phase 2:** About, Plan Your Visit, Ministries, Watch pages.
2. **Phase 3:** Events, Groups, Care, Give, Contact pages.
3. **Phase 4:** Search/filtering, working forms, full SEO pass, accessibility
   and performance checks.
4. **Phase 5:** Final GitHub + Cloudflare deployment checklist and custom
   domain walkthrough.

Let me know when you're happy with the homepage, and we'll move to Phase 2.
