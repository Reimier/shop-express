# Lessons Learned

## 2026-08-29 - React Router Context Scope & Blank Screen

### Problem
The application showed a blank white screen ("nothing is showing up") when opened in the browser.

### Root Cause
1. In `src/App.jsx`, the `<Footer />` component was rendered outside of the `<HashRouter>` boundary (`</HashRouter> <Footer />`). When `<Footer />` was updated to use `<NavLink>` for sitemap navigation, React Router threw an unhandled runtime error (`useHref() may be used only in the context of a <Router> component`), crashing the React component tree.
2. `src/App.jsx` was returning `null` during `loading = true` state when awaiting Firebase auth resolution, creating a momentary blank screen with no visual feedback.

### Prevention
1. Always wrap the entire application tree or all components using router features (`NavLink`, `Link`, `useNavigate`, `useLocation`, `useParams`) inside the Router provider (`<HashRouter>` / `<BrowserRouter>`).
2. Provide a clear visual fallback/spinner while auth state or initial data is loading rather than returning `null`.
