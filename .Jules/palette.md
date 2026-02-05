## 2026-02-01 - Accessible Loading States

**Learning:** Users often double-click buttons because they lack immediate feedback. Disabling the button and showing a spinner prevents this and clarifies system status.
**Action:** Use the `isLoading` prop pattern on all async action buttons.

## 2026-02-01 - Interactive States & Inline Styles

**Learning:** Inline styles prevent the use of pseudo-classes like `:hover` and `:focus-visible`, leading to a "dead" UI feel and accessibility issues.
**Action:** Avoid inline styles for interactive elements. Use CSS classes and `data-*` attributes (e.g., `data-variant`) to support hover, focus, and disabled states.
