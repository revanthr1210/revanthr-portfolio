# Deploying

The repo is committed and build-tested. Three steps remain, and all three need
Revanth's own accounts.

---

## 1. Push to Revanth's GitHub

On his machine, or on yours once he adds you as a collaborator.

**Create the repo** at https://github.com/new
- Name: `revanth-site`
- Visibility: **Public** (private works too, Vercel reads both)
- Do **not** add a README, .gitignore or licence. The repo already has them.

**Push:**

```bash
cd "$HOME/Desktop/Customized Resumes/revanth-site"
git remote add origin https://github.com/<his-username>/revanth-site.git
git branch -M main
git push -u origin main
```

If `git push` asks for a password, use a personal access token, not the account
password. GitHub stopped accepting passwords in 2021.

**On commit authorship:** the first commit is authored
`CodeMuscle <ganeshgovind11@gmail.com>`, because it was made on this machine. If
it should be Revanth's name on his own repo, run this **before** pushing:

```bash
git -c user.name="Revanth Ravichandran" \
    -c user.email="revanthravichandran1210@gmail.com" \
    commit --amend --reset-author --no-edit
```

---

## 2. Host on Vercel

1. Sign in at https://vercel.com with **GitHub**, using Revanth's account.
2. **Add New → Project**, pick `revanth-site`.
3. Vercel detects Astro on its own. Leave every setting at its default:
   - Framework: Astro
   - Build command: `npm run build`
   - Output: handled by `@astrojs/vercel`
4. **Deploy.**

Live in about a minute at `https://revanth-site.vercel.app`, and every push to
`main` redeploys automatically.

**Custom domain**, later: Project → Settings → Domains. A `.in` domain is
roughly ₹700 to ₹1,000 a year and makes the link on a resume read much better
than a `vercel.app` subdomain.

---

## 3. Turn on the browser CMS

Until this step, content is edited locally (`npm run dev` → `/keystatic`) and
pushed. After it, Revanth edits on the live site and the changes commit
themselves.

**a.** In `keystatic.config.ts`, change one line:

```ts
// from
storage: { kind: 'local' },
// to
storage: { kind: 'github', repo: '<his-username>/revanth-site' },
```

**b.** Create the GitHub App: visit `https://<the-vercel-url>/keystatic` and
follow the prompt, or do it by hand at
https://keystatic.com/docs/github-mode. It walks through creating the app and
gives you three values.

**c.** Add them in Vercel → Project → Settings → Environment Variables:

```
KEYSTATIC_GITHUB_CLIENT_ID
KEYSTATIC_GITHUB_CLIENT_SECRET
KEYSTATIC_SECRET
```

**d.** Redeploy. `/keystatic` now asks him to sign in with GitHub, and each save
becomes a commit.

Nobody else can edit: the app only grants access to people with write access to
the repo.

---

## What he can change without any help

Once step 3 is live, at `/keystatic`:

```
Settings      name, role, email, LinkedIn, GitHub, resume file,
              availability line, local-time toggle
Home page     headline, intro, the metrics (add, remove, reorder, hide)
About page    heading, photo, paragraphs
Work areas    title, summary, points, tags, which diagram, show/hide
Experience    roles, dates, points, show/hide
Toolkit       groups and items, mark any item "core"
Certifications title, issuer, date, show/hide
```

Every item has **Show on site**. Untick to hide a card or a whole section
without deleting it.

To swap the resume PDF: put the new file in `public/`, then set **Resume file**
in Settings to its filename.

---

## Checks before you call it done

```bash
npm run build          # must say Complete
npx astro check        # type check
```

And on the deployed site: load `/`, `/work`, `/about`, `/resume`, click all
three theme buttons, download the resume, and open it at phone width.
