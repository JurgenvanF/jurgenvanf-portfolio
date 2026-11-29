import { useState, useEffect, useLayoutEffect, lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useLocation,
} from "react-router-dom";
import Home from "./pages/home/Home.jsx";
import useScrollLock from "./hooks/useScrollLock.js";

import {
  Menu,
  X,
  User,
  GraduationCap,
  Briefcase,
  Folder,
  Sun,
  Moon,
} from "lucide-react";

import "./App.css";

const Education = lazy(() => import("./pages/education/Education.jsx"));
const Profession = lazy(() => import("./pages/profession/Profession.jsx"));
const Projects = lazy(() => import("./pages/projects/Projects.jsx"));
const NotFound = lazy(() => import("./pages/error/NotFound.jsx"));

const NAV_ITEMS = [
  { to: "/", label: "Home", icon: <User />, class: "home" },
  {
    to: "/opleiding",
    label: "Opleiding",
    icon: <GraduationCap />,
    class: "education",
  },
  {
    to: "/beroep",
    label: "Beroep",
    icon: <Briefcase />,
    class: "profession",
  },
  {
    to: "/projecten",
    label: "Projecten",
    icon: <Folder />,
    class: "projects",
  },
];

const PAGE_CLASSES = {
  "/opleiding": "education",
  "/beroep": "profession",
  "/projecten": "projects",
};

function readSavedDarkMode() {
  try {
    const saved = localStorage.getItem("darkMode");
    if (saved !== null) return saved === "true";
  } catch {
    // localStorage can be unavailable (private mode, blocked storage)
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function flashClass(element) {
  element.classList.add("clicked");
  setTimeout(() => element.classList.remove("clicked"), 200);
}

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(readSavedDarkMode);
  const location = useLocation();

  useScrollLock(sidebarOpen);

  // Scroll to hash or top whenever the route changes. Pages are lazy loaded,
  // so the hash target may not exist yet: retry for a short while.
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      return undefined;
    }

    let frame;
    let attempts = 0;
    const tryScroll = () => {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      } else if (attempts < 30) {
        attempts += 1;
        frame = requestAnimationFrame(tryScroll);
      }
    };
    tryScroll();

    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  // Update body class based on current route (layout effect avoids a flash)
  useLayoutEffect(() => {
    document.body.className = PAGE_CLASSES[location.pathname] ?? "home";
  }, [location.pathname]);

  // Apply dark mode class and save preference
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    try {
      localStorage.setItem("darkMode", darkMode);
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  return (
    <>
      <nav className="hero" aria-label="Hoofdnavigatie">
        <NavLink to="/" className="hero__title">
          <div className="hero__logo">JF</div>
          <p className="hero__brand">Portfolio</p>
        </NavLink>

        {/* Mobile toggle button */}
        <button
          className="hero__toggle"
          onClick={() => setSidebarOpen((open) => !open)}
          aria-label={sidebarOpen ? "Sluit menu" : "Open menu"}
          aria-expanded={sidebarOpen}
          aria-controls="main-menu"
        >
          {sidebarOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Overlay for mobile sidebar */}
        <div
          className={`hero__overlay ${sidebarOpen ? "active" : ""}`}
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />

        <div id="main-menu" className={`hero__nav ${sidebarOpen ? "open" : ""}`}>
          {/* Dark Mode Toggle */}
          <button
            className={`hero__darkmode ${
              sidebarOpen ? "hero__darkmode--mobile" : "hero__darkmode--desktop"
            }`}
            onClick={(e) => {
              setDarkMode((value) => !value);
              flashClass(e.currentTarget);
            }}
            aria-label={
              darkMode ? "Schakel naar lichte modus" : "Schakel naar donkere modus"
            }
          >
            {darkMode ? <Sun size={24} /> : <Moon size={24} />}
          </button>

          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `hero__link hero__link--${item.class}${isActive ? " active" : ""}`
              }
              onClick={(e) => {
                setSidebarOpen(false);
                flashClass(e.currentTarget);
              }}
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      <main>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/opleiding" element={<Education />} />
            <Route path="/beroep" element={<Profession />} />
            <Route path="/projecten" element={<Projects />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
