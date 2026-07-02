# Accessibility Audit

## WCAG 2.1 Compliance
- **Keyboard Navigation**: Implemented heavily across DataTable and Shell layouts.
- **Focus Management**: Handled out-of-the-box by Radix primitives (`Dialog`, `DropdownMenu`).
- **Semantic HTML**: All dashboards employ `main`, `nav`, `section` natively.
- **ARIA Attributes**: `aria-label` used cleanly where required, minimizing aria bloat.

### Verdict
✅ Platform meets fundamental A11y expectations for SaaS usage.
