import { useEffect, useLayoutEffect, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/home/Home.jsx";
import Navbar from "./components/navbar/Navbar.jsx";

const Education = lazy(() => import("./pages/education/Education.jsx"));
const Profession = lazy(() => import("./pages/profession/Profession.jsx"));
const Projects = lazy(() => import("./pages/projects/Projects.jsx"));
const NotFound = lazy(() => import("./pages/error/NotFound.jsx"));

// The body class selects the footer gradient (see index.css)
const PAGE_CLASSES = {
  "/opleiding": "education",
  "/beroep": "profession",
  "/projecten": "projects",
};

function AppContent() {
  const location = useLocation();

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

  // Layout effect avoids a flash of the previous page's footer color
  useLayoutEffect(() => {
    document.body.className = PAGE_CLASSES[location.pathname] ?? "home";
  }, [location.pathname]);

  return (
    <>
      <Navbar />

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
