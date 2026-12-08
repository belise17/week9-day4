
import { NavLink, Navigate, Route, Routes } from "react-router-dom";

import {
  ShoppingBag,
  Layers,
  MousePointerClick,
  Waves,
} from "lucide-react";

import NumberedPage from "./pages/NumberedPage";
import LoadMorePage from "./pages/LoadMorePage";
import InfinitePage from "./pages/InfinitePage";

const links = [
  {
    to: "/numbered",
    label: "Pagination",
    icon: Layers,
  },
  {
    to: "/load-more",
    label: "Load More",
    icon: MousePointerClick,
  },
  {
    to: "/infinite",
    label: "Infinite Scroll",
    icon: Waves,
  },
];

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <a href="/" className="brand">
          <span className="brand-icon">
            <ShoppingBag size={21} />
          </span>

          <span>
            WEEK<span className="brand-accent">09</span>
          </span>
        </a>

        <span className="topbar-label">
          REACT QUERY WORKSHOP
        </span>
      </header>

      <main className="container">
        <section className="hero">
          <span className="eyebrow">
            DATA FETCHING PATTERNS
          </span>

          <h1>
            Explore products<span>.</span>
          </h1>

          <p>
            Three ways to browse a collection of 194 products.
            Choose the experience that works best for you.
          </p>
        </section>

        <nav className="tabs" aria-label="Browsing methods">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                isActive ? "tab active" : "tab"
              }
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>

        <section className="content">
          <Routes>
            <Route
              path="/"
              element={<Navigate to="/numbered" replace />}
            />

            <Route
              path="/numbered"
              element={<NumberedPage />}
            />

            <Route
              path="/load-more"
              element={<LoadMorePage />}
            />

            <Route
              path="/infinite"
              element={<InfinitePage />}
            />
          </Routes>
        </section>
      </main>

      <footer>
        WEEK 09 · DAY 04
        <span>Built with React Query</span>
      </footer>
    </div>
  );
}
