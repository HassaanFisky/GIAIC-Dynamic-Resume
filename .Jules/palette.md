# Palette's Journal

## 2026-02-05 - Accessible Form Feedback
**Learning:** Replacing disruptive `alert()` with an inline message improves UX, but requires `role="status"` and `aria-live="polite"` for accessibility. Automatically hiding the message after 5s keeps the UI clean.
**Action:** Use a dedicated status div with ARIA live regions for any dynamic form feedback.
