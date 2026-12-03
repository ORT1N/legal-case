# LEGAL CASE Adaptive Premium Cards

The shared stylesheet `card-system.css` provides the visual contract for the 18 card kinds and their responsive states. It owns presentation only: content, links, authorization, and state changes remain controlled by the page that renders the card. A card kind does not imply that its feature or data source exists.

## Card kinds

Use `data-lc-card-kind` with one of these values:

`module`, `case`, `course`, `statute`, `statistic`, `achievement`, `certificate`, `news`, `ai`, `exam`, `tournament`, `recommendation`, `notification`, `user`, `update`, `action`, `help`, `admin`.

## Content contract

```html
<article class="lc-card" data-lc-card-kind="case" data-density="standard">
  <div class="lc-card__header"><span class="lc-card__badge">Category</span></div>
  <div class="lc-card__body">
    <h2 class="lc-card__title">A real case title</h2>
    <p class="lc-card__description">Use source-backed content already available to this page.</p>
    <p class="lc-card__meta"><span>Available language</span><span>Published source</span></p>
  </div>
  <div class="lc-card__actions"><a class="btn btn-gold" href="cases.html">Open case</a></div>
</article>
```

Provide only applicable metadata. Do not manufacture progress, difficulty, reading time, date, popularity, certificate status, or source information when the source does not provide it. Keep a single primary action. Place secondary actions in the action row, and avoid placing interactive controls inside a link or button card. Mark purely decorative icons with `aria-hidden="true"`; meaningful icons need an accessible name in page-owned markup.

`data-density` accepts `comfortable`, `standard` (default), or `compact`. At narrow widths the system reduces spacing, keeps content within the viewport, and preserves touch targets.

## States

- **Loading:** set `data-lc-card-state="loading"` and `aria-busy="true"`; include a decorative skeleton with `aria-hidden="true"`. The skeleton never receives focus, and the eventual content is removed from layout while loading to avoid duplicated card height.
- **Empty:** set `data-lc-card-state="empty"`; show a localized explanation and a clear next step when one exists. Put status copy in an element with `role="status"`.
- **Error:** set `data-lc-card-state="error"`; show a localized, actionable message in `role="alert"`. Do not discard the user's input.
- **Unavailable:** set `data-lc-card-state="unavailable"`; explain the actual limitation and omit disabled actions that cannot work.
- **Complete:** set `data-lc-card-state="complete"` only after the owning feature confirms completion. Never infer success from a click alone.

Example loading markup:

```html
<article class="lc-card" data-lc-card-kind="course" data-lc-card-state="loading" aria-busy="true">
  <div class="lc-card__skeleton" aria-hidden="true">
    <span class="lc-skeleton lc-skeleton--title"></span>
    <span class="lc-skeleton"></span>
    <span class="lc-skeleton lc-skeleton--short"></span>
  </div>
  <div class="lc-card__content"><!-- Keep the eventual card structure here. --></div>
</article>
```

State text remains in the document for screen readers. The skeleton motion stops when `prefers-reduced-motion: reduce` is set. Never put secrets or private learner data in cached public cards.

## Current integration

The shared component is loaded on all 13 public learning and content pages and included in the versioned offline shell. The home page uses it for platform stats, learning modules, and the daily case; the case catalog applies it to real case cards and the localized no-results state; Academy applies it to source-backed course entries, case search results, and the empty state. The other card kinds are presentational variants available to later modules; their content-producing features are not implemented by this stylesheet.
