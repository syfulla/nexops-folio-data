# nexops-folio-data

Content and configuration repository for **nexops-folio**.

## Directory Structure

```text
nexops-folio-data/
├── src/                  # Human-edited TypeScript config (edit these)
│   ├── portfolio.ts      # Portfolio content, theme, sections, and links
│   └── types.ts          # TypeScript interfaces
├── generated/            # Auto-generated on commit (do not edit directly)
│   └── portfolio.json    # JSON consumed by nexops-folio
├── blog/                 # Markdown / MDX blog posts
│   └── hello-world.mdx
└── .githooks/
    └── pre-commit        # Blocks direct JSON edits & regenerates portfolio.json
```

## Editing Portfolio Configuration

1. Edit `src/portfolio.ts` (and `src/types.ts` if needed).
2. Stage and commit your changes:
   ```bash
   git add src/portfolio.ts
   git commit -m "Update portfolio config"
   git push
   ```
3. The `.githooks/pre-commit` hook automatically runs `npm run generate` to update `generated/portfolio.json` and stages it with your commit.

> **Note:** Direct edits to `generated/portfolio.json` without modifying `src/portfolio.ts` or `src/types.ts` are blocked by the pre-commit hook.

## Writing Blog Posts

Add `.mdx` or `.md` files inside `blog/` with frontmatter:

```mdx
---
title: "Post Title"
date: "2026-12-12"
summary: "Short summary shown on the blog list."
tags: ["Next.js", "DevOps"]
published: true
---

Your article content here...
```

Set `published: false` to keep a post as a draft.

## Setup on a New Machine

Activate the repository's Git hooks after cloning:

```bash
git config core.hooksPath .githooks
# or
npm install
```

## Connecting to `nexops-folio`

In your `nexops-folio` app environment (`.env.local` or hosting provider):

```env
CONTENT_REPO_OWNER=syfulla
CONTENT_REPO_NAME=nexops-folio-data
CONTENT_REPO_BRANCH=main
CONTENT_CONFIG_PATH=generated/portfolio.json
CONTENT_BLOG_DIR=blog
REVALIDATE_SECRET=your-random-secret
```

To trigger instant cache revalidation on every push, add a GitHub Webhook in **Settings → Webhooks**:
- **Payload URL:** `https://your-domain.com/api/revalidate`
- **Content type:** `application/json`
- **Secret:** same value as `REVALIDATE_SECRET`
- **Events:** Just the `push` event
