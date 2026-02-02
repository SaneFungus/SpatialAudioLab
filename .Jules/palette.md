## 2026-02-01 - Accessible Loading States

**Learning:** Users often double-click buttons because they lack immediate feedback. Disabling the button and showing a spinner prevents this and clarifies system status.
**Action:** Use the `isLoading` prop pattern on all async action buttons.

## 2026-10-18 - Inline Styles Block Accessibility

**Learning:** Inline styles prevent the use of pseudo-classes like `:focus-visible` and `:hover`, making it impossible to implement proper keyboard focus indicators and interaction feedback.
**Action:** Always refactor static inline styles to CSS classes to enable essential accessibility and UX states.
