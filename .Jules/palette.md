## 2026-02-01 - Accessible Loading States

**Learning:** Users often double-click buttons because they lack immediate feedback. Disabling the button and showing a spinner prevents this and clarifies system status.
**Action:** Use the `isLoading` prop pattern on all async action buttons.

## 2024-05-22 - CSS Classes for Interactive States

**Learning:** Inline styles prevent the use of pseudo-classes like `:hover` and `:focus-visible`, which are critical for accessibility. Global tag selectors pollute the namespace.
**Action:** Use scoped CSS classes (e.g., `.btn`) combined with `data-*` attributes for variants to enable rich, accessible interactions without side effects.
