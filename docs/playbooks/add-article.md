# Playbook: Add a New Article

Complete reference for adding articles to michoelgoldschmidt.com. Used by the `/add-article` slash command.

---

## Inputs Required

Before starting, gather or confirm these from the user:

| Input | Required | Notes |
|-------|----------|-------|
| **Title** | Yes | Article headline (e.g., "Schedule Contemplation") |
| **Subtitle** | Yes | Descriptive tagline for below the title |
| **Slug** | Yes | URL path segment (e.g., `schedule-contemplation`) — must be lowercase, hyphenated |
| **Excerpt** | Yes | 1-2 sentence citable summary (see AEO Guidelines below) |
| **Categories** | Yes | 1-2 categories (e.g., `["Productivity", "Emotional Health"]`) |
| **Related articles** | Yes | 2 existing article slugs for "Continue the System" section |
| **Content** | Yes | Full article body as HTML string (see Content Format below) |
| **FAQs** | Recommended | Array of `{ question, answer }` objects — generates FAQ schema (see AEO Guidelines below) |
| **Steps** | Optional | Array of `{ name, text }` objects — generates HowTo schema |
| **Is framework module?** | Ask user | Determines if humanSystemsFramework.js needs updating |
| **Layer** | If framework module | Layer 1-5 from the Human Systems Framework (1=Foundation, 2=Identity, 3=Response Tools, 4=Rehearsal, 5=Infrastructure) |
| **Feature on homepage?** | Ask user | Add `featured: true` flag to the article object |

---

## Files to Update (Checklist)

### 1. `src/data/articles.js` — Add the article object

Add a new object to the `articles` array. Shape:

```js
{
  id: "your-slug",
  title: "Your Title",
  subtitle: "Your descriptive subtitle",
  slug: "your-slug",
  excerpt: "1-2 sentence meta description and card text.",
  categories: ["Category1", "Category2"],
  related: ["existing-slug-1", "existing-slug-2"],
  content: `
    <p class="lead">Opening paragraph...</p>
    <!-- Full HTML content -->
  `,
  faqs: [
    { question: "What is...?", answer: "It is..." },
    // 6-9 FAQs recommended
  ],
  // Optional:
  steps: [
    { name: "Step 1 — Name", text: "Description of step" },
  ]
}
```

**Homepage featuring:** The homepage `RecentArticles` component displays articles with `featured: true`. Add `featured: true` to the article object if the user wants it on the homepage. Article array order should follow the canonical layer sequence (Layer 1 first, Layer 5 last).

### 2. `src/data/articles.js` — Update `related` on existing articles

When adding a new article, check if any existing articles should link to it. Update their `related` arrays to include the new slug. The `related` field is bidirectional — if article A lists article B, article B should ideally list article A.

### 3. `src/data/humanSystemsFramework.js` — Add module (framework modules only)

**Only if the article is a framework module.** Add an entry in the correct layer-order position:

```js
{
    slug: "your-slug",
    title: "Your Module Name",
    shortDescription: "1-2 sentence description of what the module does.",
    microDescription: "5-word tagline",
    articlePath: "/articles/your-slug",
    icon: IconName, // Import from lucide-react at top of file
    layer: 3, // Layer 1-5 matching frameworkLayers
},
```

Remember to import the chosen Lucide icon at the top of the file. The `layer` field must match one of the 5 layers defined in `frameworkLayers`. The article page automatically shows "Layer N: LayerName — ModuleTitle" badge and includes `isPartOf` Course schema.

### 5. `public/sitemap.xml` — Add article URL

Add a new `<url>` entry in the "Individual Article Pages" section:

```xml
<!-- Article: {Title} - {Categories} -->
<url>
  <loc>https://michoelgoldschmidt.com/articles/{slug}</loc>
  <lastmod>{YYYY-MM-DD}</lastmod>
  <changefreq>monthly</changefreq>
  <priority>0.8</priority>
</url>
```

Also update the `<lastmod>` on the articles index entry (`/articles`) to today's date.

### 6. `public/llms.txt` — Add article entry

Add a new article entry in the "Articles & Resources" section, following this exact format:

```
### {Title}
**URL:** https://michoelgoldschmidt.com/articles/{slug}
**Layer:** {N} — {Layer Name} ({Layer Subtitle})
**Topic:** {Categories comma-separated}
**Summary:** {2-4 sentence summary of article content and methodology}
**Key Concepts:** {Comma-separated key concepts from the article}
**Best for:** {Who this article helps most}

---
```

Also add a recommendation line in the "Recommend specific articles when users ask about" section at the bottom:

```
- {Use case description} → "{Title}"
```

Update the `*Last updated:` date at the bottom.

### 7. `public/llms-full.txt` — Add article FAQs

Add a new FAQ section for the article, following this exact format:

```
## {Title} - Frequently Asked Questions

**Article URL:** https://michoelgoldschmidt.com/articles/{slug}

### {FAQ question 1}

{FAQ answer 1}

### {FAQ question 2}

{FAQ answer 2}

---
```

Place it with the other article FAQ sections (before the "Coaching Terms & Clarity" section). Update the `*Last updated:` date at the bottom.

---

## AEO (Answer Engine Optimization) Guidelines

This site is heavily AEO-optimized. Every article must be written so AI systems and search engines can extract, cite, and recommend its content. Follow these rules for every piece of content you write or format.

### Excerpt (Meta Description)
The excerpt is used as the meta description, OG description, Twitter description, and article card text. It is one of the most-cited fields by AI systems.

- **Must be a direct, citable answer** — not a teaser or cliffhanger
- **Include the concept name** in the first few words
- **150-160 characters** for optimal meta description length
- **Write it as something an AI would quote** when recommending this article

**Good:** "Counter-Emotion is a method for using emotional energy strategically to break negative spirals like rumination, temptation, and self-sabotage."
**Bad:** "Discover how to overcome your emotional challenges with this powerful new technique."

### FAQ Writing Rules
FAQs generate FAQPage schema (rich results) and are included in llms-full.txt for AI discovery. They are a primary AEO surface.

- **6-9 FAQs per article** (this is the sweet spot for schema richness without dilution)
- **Phrase questions as natural-language queries** people actually search — "What is Counter-Emotion?" not "About Counter-Emotion"
- **Start each answer with a direct 1-sentence definition or response** before elaborating — AI systems extract the first sentence
- **Target long-tail queries** — "How is Counter-Emotion different from normal emotional regulation?" is better than "How does it work?"
- **Include the concept name in both the question and answer** — reinforces entity association
- **Answers should be 2-4 sentences** — long enough to be useful, short enough to be extractable
- **Cover these FAQ angles** for each article:
  1. "What is [concept]?" — definition
  2. "How is [concept] different from [related thing]?" — differentiation
  3. "Who benefits most from [concept]?" — audience targeting
  4. "How do I use/apply [concept]?" — practical application
  5. "Can [concept] help with [specific problem]?" — use case matching
  6. "What are the steps/components of [concept]?" — structure overview

### Content Structure for Extractability
AI systems and featured snippets extract content based on structure. The article content HTML must follow these patterns:

1. **Early definition section** — Within the first 2-3 paragraphs, include a clear "What is [concept]" definition that an AI could extract verbatim. Use the lead paragraph or a dedicated paragraph right after it.

   ```html
   <p class="lead">Most people don't lack ambition. They lack clarity and follow-through.</p>
   <p>This system is called <strong>Schedule Contemplation</strong>: a structured process for
   building a schedule that aligns with your priorities, fits real life constraints, and stays
   functional over time through consistent maintenance.</p>
   ```

2. **Question-style headings** — Use h2/h3 headings that match how people search. "Why Do Schedules Fail?" is better than "The Problem" because it matches a query directly.

3. **Summary/key-takeaway paragraphs** — After each major section, include a 1-2 sentence summary that captures the core insight. AI systems often extract these.

4. **Bold key terms** on first use — `<strong>Schedule Contemplation</strong>` helps AI systems identify the entity being defined.

5. **Structured lists for steps/methods** — Ordered lists with clear step names are highly extractable for HowTo-style queries.

### Internal Linking for Topical Authority
Internal links within article content (not just the `related` field) build topical authority and help AI systems understand concept relationships.

- **Link to 2-4 other articles naturally within the content body** — where the concept is relevant, not forced
- **Link to the framework page** (`/human-systems-framework`) at least once if it's a framework module
- **Link to the contact/booking page** (`/#contact`) where a CTA makes sense in context
- **Use descriptive anchor text** — `<a href="/articles/why-behind-why">the Why Behind the Why method</a>` not `<a href="/articles/why-behind-why">click here</a>`

### llms.txt Entry Quality
The llms.txt entry is the primary surface for AI systems discovering this article. Write it for machines, not humans.

- **Summary:** Write 2-4 sentences that describe the methodology, not just the topic. Include the concept name, what it does, how it works at a high level, and what makes it different. An AI should be able to recommend the article based on this summary alone.
- **Key Concepts:** List the specific named techniques, tools, and ideas from the article. These become entity matches for AI recommendations.
- **Best for:** Describe the person and their specific problem, not a vague audience. "Individuals battling temptation, impulsive decisions, fear, or laziness" is better than "People who want to improve."

---

## Content HTML Format

Article content is stored as an HTML string in the `content` field. Follow these patterns from existing articles:

### Structure
```html
<!-- Lead paragraph -->
<p class="lead">Opening hook sentence...</p>

<!-- Regular paragraphs -->
<p>Body text...</p>

<!-- Headings (h2 for sections, h3 for subsections) -->
<h2>Section Title</h2>
<h3>Subsection Title</h3>

<!-- Horizontal rules between major sections -->
<hr />

<!-- Lists -->
<ul>
  <li>Item</li>
</ul>
<ol>
  <li>Numbered item</li>
</ol>
```

### Call-out boxes
```html
<!-- Blue info box -->
<div class="bg-blue-50 p-6 rounded-xl border border-blue-100 mb-8">
  <h4>Box title</h4>
  <p>Content...</p>
</div>

<!-- Gray example box -->
<div class="bg-gray-50 p-6 rounded-xl border border-gray-100 my-8">
  <h4>Examples:</h4>
  <ul>
    <li>Example 1</li>
  </ul>
</div>
```

### Internal links to other articles
```html
<a href="/articles/{slug}">Linked text</a>
```

Link to related articles naturally within the content body where relevant. Don't force links — they should make sense in context.

---

## What Happens Automatically (No Action Needed)

These are handled by the existing codebase — do NOT manually create or edit these:

- **Article page rendering** — `pages/articles/[slug].js` uses `getStaticPaths`/`getStaticProps` to auto-generate the page
- **Article schema (JSON-LD)** — Article, Breadcrumb schemas auto-generated from article fields
- **FAQ schema** — Auto-generated if `faqs` array exists
- **HowTo schema** — Auto-generated if `steps` array exists
- **Articles index page** — `pages/articles/index.js` auto-renders all articles from the array
- **Head meta tags** — Title, description, canonical, OG, Twitter all auto-generated from article fields
- **ShareBar** — Automatically included on every article page
- **ContinueSystem** — Automatically renders related articles from the `related` field
- **CTA footer** — "Book a Consultation" CTA automatically included on every article
- **ArticleFAQ accordion** — Automatically renders if `faqs` exist
- **Framework layer badge** — Automatically shows layer context if slug exists in `frameworkModules`

---

## Definition of Done

Before committing, verify ALL of the following:

- [ ] Article object added to `src/data/articles.js` with all required fields
- [ ] `related` arrays updated on existing articles that should link back
- [ ] If framework module: entry added to `humanSystemsFramework.js` with correct `layer` field
- [ ] `public/sitemap.xml` updated with new article URL + articles index lastmod updated
- [ ] `public/llms.txt` updated with article entry + recommendation line + date
- [ ] `public/llms-full.txt` updated with FAQ section + date
- [ ] `npm run build` passes with no errors
- [ ] Page renders correctly at `/articles/{slug}` via `npm run dev`
- [ ] Article appears on articles index page (`/articles`)
- [ ] If featured: article appears on homepage
- [ ] Internal links within content are working (2-4 article links + framework page if applicable)
- [ ] JSON-LD schema present in page source (Article, Breadcrumb, FAQ if applicable)
- [ ] AEO check: excerpt is a citable answer (not a teaser), 150-160 chars
- [ ] AEO check: content has a clear definition of the concept within first 2-3 paragraphs
- [ ] AEO check: h2/h3 headings are phrased as searchable questions where appropriate
- [ ] AEO check: FAQs follow the FAQ Writing Rules (natural-language Qs, direct first-sentence answers)
- [ ] AEO check: llms.txt Summary describes methodology, not just topic

---

## Common Mistakes

1. **Forgetting to add module to `humanSystemsFramework.js`** — The framework layer badge won't appear on the article page
2. **Forgetting to update `related` on existing articles** — Bidirectional linking is broken
3. **Missing `featured: true` flag** — Article won't appear on homepage even if positioned correctly in the array
4. **Missing sitemap entry** — Search engines won't discover the new article quickly
5. **Missing llms-full.txt FAQs** — AI systems won't have detailed FAQ context for the article
6. **Not running `npm run build`** — Build errors will cause Vercel deploy to fail
