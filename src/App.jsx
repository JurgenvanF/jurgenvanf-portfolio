import { useEffect, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/home/Home.jsx";
import Navbar from "./components/navbar/Navbar.jsx";
import Footer from "./components/footer/Footer.jsx";
import ErrorBoundary from "./components/error-boundary/ErrorBoundary.jsx";

const Education = lazy(() => import("./pages/education/Education.jsx"));
const Profession = lazy(() => import("./pages/profession/Profession.jsx"));
const Projects = lazy(() => import("./pages/projects/Projects.jsx"));
const NotFound = lazy(() => import("./pages/error/NotFound.jsx"));

// TEMPORARY: a page that crashes on purpose, to test the 500 page. Remove this
// component and its route when done.
function CrashTest() {
  throw new Error("Test crash for the 500 page");
}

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

  return (
    <>
      <Navbar />

      <main>
        <ErrorBoundary key={location.pathname}>
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/opleiding" element={<Education />} />
              <Route path="/beroep" element={<Profession />} />
              <Route path="/projecten" element={<Projects />} />
              {/* TEMPORARY: remove together with CrashTest */}
              <Route path="/500-test" element={<CrashTest />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>

      <Footer />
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
