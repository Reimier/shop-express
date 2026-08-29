# Update Logs

## [2026-08-29] - Fix Browser Caching & Stale UI on Initial Visit

### Summary
Fixed the issue where first-time visitors or direct URL visits saw the stale/old UI until refreshing by implementing cache-busting meta headers and service worker unregistration.

### Changes Made
1. **Cache Control Headers (`index.html`)**:
   - Added `<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate" />`, `<meta http-equiv="Pragma" content="no-cache" />`, and `<meta http-equiv="Expires" content="0" />` to force browsers to always revalidate `index.html` rather than serving stale hashed bundle references.
2. **Service Worker Cleanup (`src/main.jsx`)**:
   - Added automatic deregistration of any stale background service workers on initialization.

## [2026-08-29] - Comprehensive Responsive Design Upgrade

### Summary
Made the entire application responsive across all screen sizes (Mobile: 320px–480px, Tablet: 481px–768px, Laptop: 769px–1024px, Desktop: 1025px+), fixing horizontal overflow bugs, fixed pixel widths, and layout clipping.

### Changes Made
1. **Global Reset & Design System (`index.html`, `src/index.css`)**:
   - Added global `*, *::before, *::after { box-sizing: border-box; }` and `overflow-x: hidden` to prevent layout overflow.
   - Connected Google Fonts 'Inter' for modern typography.
   - Defined CSS custom properties for color tokens, border radiuses, and elevation shadows.

2. **Navigation (`NavBar.jsx`, `navbar.css`, `NavBar2.jsx`, `navbar-2.css`)**:
   - Added responsive hamburger menu toggle and animated mobile navigation drawer for screens < 868px.
   - Replaced fixed search width (500px) with fluid flex search input.
   - Enabled Enter-key search submission and automatic mobile drawer closing upon link selection.
   - Fixed React `class` attributes to `className`.

3. **Categories Bar (`Categories.jsx`, `categories.css`)**:
   - Implemented smooth horizontal touch-scrolling with hidden scrollbars for touch/mobile devices.
   - Updated category link styling to responsive pill chips with active/hover states.

4. **Product Grid & Cards (`Products.jsx`, `products.css`, `ProductCard.jsx`, `product-card.css`)**:
   - Upgraded product container from loose flex-wrap to an adaptive CSS Grid (`repeat(auto-fill, minmax(190px, 1fr))` on desktop/tablet; `repeat(2, 1fr)` on mobile).
   - Removed fixed 130px card width; cards now fluidly fit the grid with consistent aspect-ratio image containers and 2-line title clamps.

5. **Home Page (`HomePage.jsx`, `home-page.css`)**:
   - Converted fixed 530px sale banners into fluid promo cards that sit side-by-side on desktop and stack cleanly on smaller screens.
   - Added responsive spacing to prevent header overlap.

6. **Category Page (`CategoryPage.jsx`, `category-page.css`)**:
   - Removed hardcoded 350px left margin on `#result-title` in favor of a centered container.
   - Integrated the responsive product grid and empty-state feedback.

7. **Product View (`ProductView.jsx`, `product-view.css`)**:
   - Created a 2-column desktop layout that cleanly stacks into a single column on mobile/tablet devices.
   - Added interactive thumbnail gallery switching and touch-scrollable thumbnail strip.
   - Implemented full-width touch-friendly CTA buttons.

8. **Auth & Profile Pages (`LoginPage`, `RegisterPage`, `ContactPage`, `ProfilePage`)**:
   - Replaced rigid 200px gaps with adaptive flex layouts that stack the brand logo and form vertically on mobile/tablet.
   - Removed hardcoded input widths (300px, 122px) in favor of 100% fluid widths and responsive name row grids.

9. **Footer & Router Context Fix (`App.jsx`, `Footer.jsx`, `footer.css`)**:
   - Resolved blank screen issue by moving `<Footer />` inside `<HashRouter>` to provide React Router context for `<NavLink>`.
   - Added a visible loading state during Firebase authentication initialization in `App.jsx` instead of returning `null`.
   - Updated sitemap items to functional navigation links and corrected typo in Privacy Policy.
