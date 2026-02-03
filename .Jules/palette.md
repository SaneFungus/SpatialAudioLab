## 2026-02-01 - Accessible Loading States

**Learning:** Users often double-click buttons because they lack immediate feedback. Disabling the button and showing a spinner prevents this and clarifies system status.
**Action:** Use the `isLoading` prop pattern on all async action buttons.

## 2026-02-02 - Interactive States & Inline Styles

**Learning:** Inline styles prevent the use of crucial accessibility pseudo-classes like `:focus-visible` and `:hover`. This leaves keyboard users without focus indicators and mouse users without feedback.
**Action:** Always move base styles for interactive elements to CSS classes to enable full accessibility support.
