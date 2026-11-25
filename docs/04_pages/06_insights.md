# Insights `/insights` (Phase 2)

**Job of the page:** demonstrate expertise and bring in search traffic with short, useful articles on Ugandan media and communications.

## Rules

- Publish no sooner than 3 approved posts exist. Until then, the nav link and Home section stay hidden.
- Posts are MDX files in `app/content/insights/` with this frontmatter: `title`, `description`, `date`, `author`, `cover`, `coverAlt`, `pillar`.
- Each post is 600–1200 words, with one clear takeaway and an author byline.
- Schema: `Article`, `BreadcrumbList`.

## Index page

`PageHeader`, then the newest post as a large feature, then `InsightsGrid` (3 columns on desktop) sorted by date, then `CtaBand`. No pagination until there are more than 12 posts.

## Post page

`PageHeader` (breadcrumbs, pillar badge, title, date, author), cover image, `Prose` (narrow container), related service link, "More insights" (3 posts), `CtaBand`.

## Starter topics (the client chooses 3)

1. How to get a press release published in Uganda's national papers
2. Crisis communication: the first 24 hours for an institution
3. What a public opinion poll can tell a ministry or brand before a campaign
4. School admissions campaigns that work: lessons from the education sector
5. Media buying across print, radio, TV and digital in Uganda: planning the mix
