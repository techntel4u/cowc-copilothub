# AI Learning Hub

Self-paced AI training for staff at City of Wolverhampton College, covering three tools:

| Space | For | Folder |
|---|---|---|
| **Copilot** | All staff. Every task is marked **Works on Free**, **Free With Limits** or **Premium Only** | `copilot/` |
| **Gemini** | Staff aged 18+ on Google Workspace for Education Plus | `gemini/` |
| **Claude** | Staff with a paid Claude Team plan Standard seat | `claude/` |

The home page (`index.html`) lets staff choose a tool. Each space has: browse by tool or by problem, task cards with tickable steps, fillable prompt slips with Copy, a Start Here page (prompt builder, plan comparison, safe use, quick wins), Scheduling/automation, **For Teachers**, a Prompt Bank, A Week With the tool, Ideas From the Experts (YouTube channels) and Help.

Support: Business Learning Technologies Team, blt@wolvcoll.ac.uk

## Copilot free vs Premium

In the Copilot space, staff can set **My plan** (Free or Premium) in the top bar. Premium-only tasks are faded for Free users, task pages show a warning, and the Prompt Bank can filter by plan. Plan labels are based on Microsoft's licence comparison (Microsoft Learn, "Microsoft Copilot overview", December 2026).

## Brand

City of Wolverhampton College Brand Guidelines (Sept 2024): gold `#debb4d`, purple `#2e2133`, supporting orange `#f5a36c` and yellow `#fabf74`; Barlow and Barlow Condensed, self-hosted (SIL Open Font Licence, `assets/fonts/OFL-Barlow.txt`) with Arial fallback; left-aligned text; Title Case headings; college terminology ("students"; times as 8am or 7.30am). The college logo and product logos are not used.

## Publishing with GitHub Pages

No build step. **Settings > Pages**, Source: *Deploy from a branch*, branch `main`, folder `/ (root)`. The site appears at `https://techntel4u.github.io/cowc-copilothub/`.

## Editing content

Each space's content is in its own `data.js` (`copilot/data.js`, `gemini/data.js`, `claude/data.js`). A card has `id`, `title`, `tool`, `task`, `purpose`, `why`, `steps`, `prompt`, `tip`, optional `check` (shown as **Check With IT**), `links` (**Learn More**), and for Copilot `plan` (`free`, `limited`, `premium`) with `planNote`. Put the parts of a prompt that staff replace in `[square brackets]`. `meta` at the top of each file controls the home page, Start Here page and scheduling band for that tool.

Features, limits and steps were checked against official Microsoft, Google and Anthropic documentation in December 2026. AI tools change often, so review the content each term.

## Files

```
index.html            AI Learning Hub home: choose a tool
copilot/ gemini/ claude/
  index.html          page shell for the space
  data.js             all content for the space
assets/css/style.css  shared styles
assets/js/app.js      shared engine: routing, search, prompt slips, plans, progress
assets/fonts/         Barlow (self-hosted)
downloads/            The Ultimate Copilot Guide (Word)
```
