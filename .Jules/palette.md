## 2024-12-19 - [Form Feedback & Accessibility]
**Learning:** Replacing disruptive JavaScript alert() with an inline, non-blocking success message improves UX by maintaining the user's context. Adding aria-live="polite" and role="status" ensures that the feedback is accessible to screen reader users without interrupting their flow.
**Action:** Always prefer inline ARIA-live regions over alert() for non-critical user feedback. Use e.target.reset() to provide a clear signal of completion.
