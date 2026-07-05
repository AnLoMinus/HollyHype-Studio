# Mobile-First Optimization Protocol (HollyRap Custom Instructions)

When building or modifying UI elements, strictly adhere to these responsive design standards:

## 1. Layout & Structure
- **Flex/Grid:** Prefer flexible layouts over fixed sizes.
- **Breakpoints:** Use standard Tailwind prefixes (`sm:`, `md:`, `lg:`, `xl:`).
- **No Horizontal Scroll:** Use `overflow-x-hidden` where necessary.
- **Viewport:** Ensure proper meta tag exists in index.html.

## 2. UI/UX Standards
- **Touch Targets:** Minimum **44x44px** for buttons and links.
- **Typography:** Minimum **16px (text-base)** for readability and to prevent iOS auto-zoom on inputs. Use relative units (`rem`, `em`).
- **Paddings:** Maintain consistent side padding (16px-20px) on mobile containers.

## 3. Responsive Components
- **Navigation:** Mobile-friendly menus (Drawer/Hamburger).
- **Images:** Always `max-width: 100%; height: auto;`.
- **Forms:** Labels must be accessible, inputs must be large enough for touch.

## 4. Performance & Interaction
- **Input Zoom:** Avoid auto-zoom on scale by setting font-size to 16px.
- **States:** Ensure distinct `:active` or `:focus` states for mobile feedback since `:hover` is unreliable.
