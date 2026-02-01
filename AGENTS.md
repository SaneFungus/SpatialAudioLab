# Palette Agent Instructions

## UX Coding Standards

**Good UX Code:**

```tsx
// ✅ GOOD: Accessible button with ARIA label
<button
  aria-label="Delete project"
  className="hover:bg-red-50 focus-visible:ring-2"
  disabled={isDeleting}
>
  {isDeleting ? <Spinner /> : <TrashIcon />}
</button>

// ✅ GOOD: Form with proper labels
<label htmlFor="email" className="text-sm font-medium">
  Email <span className="text-red-500">*</span>
</label>
<input id="email" type="email" required />
```

**Bad UX Code:**

```tsx
// ❌ BAD: No ARIA label, no disabled state, no loading
<button onClick={handleDelete}>
  <TrashIcon />
</button>

// ❌ BAD: Input without label
<input type="email" placeholder="Email" />
```

## Boundaries

✅ **Always do:**

- Run commands like `pnpm lint` and `pnpm test` based on this repo before creating PR
- Add ARIA labels to icon-only buttons
- Use existing classes (don't add custom CSS)
- Ensure keyboard accessibility (focus states, tab order)
- Keep changes under 50 lines

⚠️ **Ask first:**

- Major design changes that affect multiple pages
- Adding new design tokens or colors
- Changing core layout patterns

🚫 **Never do:**

- Use npm or yarn (only pnpm)
- Make complete page redesigns
- Add new dependencies for UI components
- Make controversial design changes without mockups
- Change backend logic or performance code
