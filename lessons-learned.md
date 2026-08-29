# Lessons Learned

## 2026-08-29 - Stale UI / Aggressive Browser Caching on Initial Visits

### Problem
When visiting the website, users saw the old UI version and had to manually refresh the page to see the newly updated UI.

### Root Cause
1. Browsers aggressively cache the root `index.html` document in disk/memory cache. While Vite creates content-hashed assets (`index-[hash].js`), the unhashed `index.html` file cached by the browser continued to point to old bundle filenames on standard visits.
2. Only pressing manual refresh (F5 / Reload) caused the browser to bypass its local disk cache and request the updated `index.html`.
3. Stale service workers or un-deployed gh-pages branches can also serve stale cached assets.

### Prevention
1. Add cache control headers directly into [index.html](file:///c:/Users/Ier%20Reyes/OneDrive/Documents/e-commerce/e-commerce/index.html) (`<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate" />`, `<meta http-equiv="Pragma" content="no-cache" />`, `<meta http-equiv="Expires" content="0" />`) so browsers always fetch the freshest `index.html`.
2. Add automatic service worker cleanup in [main.jsx](file:///c:/Users/Ier%20Reyes/OneDrive/Documents/e-commerce/e-commerce/src/main.jsx) to deregister any legacy background caching workers.
3. Always run `npm run deploy` after building updates to sync the `gh-pages` branch with the newest production build.

## 2026-08-29 - React Router Context Scope & Blank Screen

### Problem
The application showed a blank white screen ("nothing is showing up") when opened in the browser.

### Root Cause
1. In `src/App.jsx`, the `<Footer />` component was rendered outside of the `<HashRouter>` boundary (`</HashRouter> <Footer />`). When `<Footer />` was updated to use `<NavLink>` for sitemap navigation, React Router threw an unhandled runtime error (`useHref() may be used only in the context of a <Router> component`), crashing the React component tree.
2. `src/App.jsx` was returning `null` during `loading = true` state when awaiting Firebase auth resolution, creating a momentary blank screen with no visual feedback.

### Prevention
1. Always wrap the entire application tree or all components using router features (`NavLink`, `Link`, `useNavigate`, `useLocation`, `useParams`) inside the Router provider (`<HashRouter>` / `<BrowserRouter>`).
2. Provide a clear visual fallback/spinner while auth state or initial data is loading rather than returning `null`.
