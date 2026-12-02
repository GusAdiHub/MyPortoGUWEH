# Gus Adi — Personal Developer Portfolio

Personal developer portfolio built with **Astro 5**, **TypeScript**, **Tailwind CSS v4**, and **Lucide Astro** with a responsive radial sidebar, bilingual content, and light and dark themes. See `DESIGN.md` for the layout and visual system. The radial menu opens static pages for Projects (`/projects/`), About (`/about/`), Skills (`/skills/`), GitHub (`/github/`), and Contact (`/contact/`). Route paths live in `src/data/navigation.ts`.

---

## 1. Tech Stack

- **Framework:** Astro v5 (Static-first)
- **Navigation:** Astro ClientRouter prepares static pages while the radial menu closes. Internal links also work with JavaScript disabled.
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + CSS Custom Properties
- **Icons:** `lucide-astro`
- **Fonts:** Inter and Space Grotesk are served as local Latin WOFF2 subsets with their licenses in `public/fonts/`.
- **Deployment Target:** Vercel (Static Output)

---

## 2. Commands

| Command | Action |
|---|---|
| `npm install` | Install project dependencies |
| `npm run dev` | Start local development server at `http://localhost:4321` |
| `npm run check` | Run `astro check` for TypeScript and Astro diagnostics |
| `npm run build` | Build production static site to `./dist/` |
| `npm run preview` | Preview production build locally |

---

## 3. Updating Portfolio Content

All portfolio content and translations are separated from UI components inside `src/data/`:

- **`src/data/profile.ts`**:
  - `profile`: Name, role, headline, bio, `githubUsername` (`GusAdiHub`), `email` (`gusplet123@gmail.com`), `linkedinUrl`, `instagramUrl`, and `cvUrl`.
  - **Adding CV PDF**: Place your PDF inside `public/` (e.g. `public/cv_gus_adi.pdf`) and set `cvUrl.id` / `cvUrl.en` to `'/cv_gus_adi.pdf'`. The download buttons appear in Hero and Contact for each configured language.
  - **Social profiles**: Set `linkedinUrl` and `instagramUrl` to the confirmed public profile URLs for Contact.
  - `projects`: Update `workflow`, `repoUrl`, `demoUrl`, and `image` (place screenshots in `public/projects/`), or add new verified projects.
  - `profile.currentlyExploring`: Update the bilingual learning focus cards on the About page.
  - `techCategories`: List technologies you have used under the appropriate categories.
  - `experiences`: Add verified education, work, or organization timeline items.
- **`src/data/i18n.ts`**:
  - Centralized bilingual (`id` and `en`) UI dictionary.

---

## 4. GitHub Integration & Caching (`src/components/GitHubActivity.astro`)

- Browser requests start as the GitHub section approaches the viewport. The static build completes independently of both APIs.
- The [GitHub REST user endpoint](https://docs.github.com/en/rest/users/users#get-a-user) supplies `public_repos` and `followers`. The [unauthenticated limit](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api#primary-rate-limit-for-unauthenticated-users) is 60 requests per hour per originating IP.
- The [GitHub public repositories endpoint](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user) supplies up to four repositories ordered by latest push. Cards use `name`, `description`, `language`, and `pushed_at`. The repository list loads independently of profile statistics and the contribution calendar.
- The [contributions API](https://github.com/grubersjoe/github-contributions-api) supplies `contributions[]{ date, count, level }` for `y=last`. The calendar uses the activity visible on the user's GitHub profile and sums the returned daily counts.
- Successful results are validated and cached in browser storage per username for 1 hour, with an 8-second timeout per request. If a request fails, the last valid result is reused if available. The UI displays an empty or unavailable state when appropriate and always links to the public GitHub profile.
- `PUBLIC_GITHUB_USERNAME` optionally overrides the public username across the site. The integration uses public endpoints and requires no token.

---

## 5. Deployment (Vercel)

1. Push the repository to GitHub.
2. Import the project in Vercel.
3. Framework Preset: **Astro** (`npm run build`, output directory `dist`).
4. Deploy. No environment variables are required for the static MVP.
