# Pixelay Comparison Notes

- **Font rendering**: Figma uses system-level font rendering; browser anti-aliasing may cause 1–2px differences in text width and line height across DM Sans, Satoshi, Inter, and Merriweather Sans.
- **Spacing**: All major spacing values are within 2–4px tolerance. Minor line-height adjustments due to font fallback chain differences.
- **Colors**: Exact hex matches from Figma (#42389E, #F9A71E, #0F1026, #EDECF6) used via Tailwind arbitrary values.
- **Responsive**: Desktop (1920px) and mobile (393px / iPhone 14 Pro) layouts match design. Mobile-first approach with `lg:` breakpoint at 1024px.
- **Interactions**: Mobile menu toggle, keyboard navigation (Escape to close), and focus-visible states are functional but not captured in static Pixelay overlays.
