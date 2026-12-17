# Copilot Hub

Self-paced training site for Microsoft 365 Copilot (Premium) at City of Wolverhampton College. Staff can browse by **tool** or by **problem**, open a task card, follow the steps, fill in and copy a ready-made prompt, and track what they have tried.

Support: Business Learning Technologies Team, blt@wolvcoll.ac.uk

## What's in it

- **50 task cards** across 10 areas: Copilot app, Outlook, Teams, Word, Excel, PowerPoint, OneNote and Notebooks, Agents, Edge, and Scheduling
- **15 problems** ("My inbox is out of control", "I need to present to SLT or governors" and others), each linked to the cards that help
- **Prompt slips**: the [square-bracket] parts of each prompt can be typed over where they sit, and Copy produces the finished prompt
- **Start Here**: how the site works, a prompt builder using the four-part formula, a Chat vs Premium comparison, safe-use guidance, the top 10 quick wins and a first-week plan
- **Prompt Bank**, **A Week With Copilot**, **Ideas From the Experts** (YouTube channels) and **Help** (troubleshooting, glossary, sources)
- **Progress tracking**: ticked steps and "tried" cards are saved in the browser's local storage only. Nothing is sent anywhere.
- The full Word guide is available to download from `downloads/`

## Brand

Follows the City of Wolverhampton College Brand Guidelines (Sept 2024): gold `#debb4d` and purple `#2e2133` with the supporting orange, yellow and greys; Barlow and Barlow Condensed, self-hosted under the SIL Open Font Licence (see `assets/fonts/OFL-Barlow.txt`), with Arial as the fallback; left-aligned text; Title Case headings; college terminology ("students"; times written as 8am or 7.30am). The college logo is deliberately not used.

## Publishing with GitHub Pages

No build step is needed. In the repository go to **Settings > Pages**, set **Source** to *Deploy from a branch*, choose `main` and `/ (root)`, then save. The site will appear at `https://techntel4u.github.io/cowc-copilothub/`.

## Editing content

All content lives in `assets/js/data.js` (cards, problems, workflows, glossary and sources). Each card has: `id`, `title`, `tool`, `task`, `purpose`, `why`, `steps`, `prompt`, `tip`, an optional `check` (shown as **Check With IT**), and `links` (shown as **Learn More**). Put the parts of a prompt that staff should replace in `[square brackets]`.

Features, limits and steps were checked against Microsoft documentation in December 2026. Copilot changes often, so review the cards each term.

## Files

```
index.html            page shell, header and footer
assets/css/style.css  all styles
assets/js/data.js     all content
assets/js/app.js      routing, search, prompt slips, progress
assets/fonts/         Barlow (self-hosted)
downloads/            The Ultimate Copilot Guide (Word)
```
