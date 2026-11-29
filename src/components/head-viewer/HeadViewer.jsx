import { useState, useCallback, lazy, Suspense } from "react";
import ErrorBoundary from "../error-boundary/ErrorBoundary";
import profile from "../../assets/profilepicture4.jpeg";
import "./HeadViewer.scss";

// three.js is large, so only load the 3D scene when it is needed
const HeadScene = lazy(() => import("./HeadScene"));

function getToggleLabel({ failed, loading, show3d }) {
  if (failed) return "3D niet beschikbaar";
  if (loading) return "3D laden…";
  return show3d ? "Maak me 2D" : "Maak me 3D";
}

export default function HeadViewer() {
  // The user wants to see the 3D model
  const [want3d, setWant3d] = useState(false);
  // The scene is mounted (and stays mounted once requested)
  const [requested, setRequested] = useState(false);
  // The model is loaded and in the scene
  const [ready, setReady] = useState(false);
  // Loading the scene failed (chunk, model or WebGL)
  const [failed, setFailed] = useState(false);

  const handleReady = useCallback(() => setReady(true), []);
  const handleError = useCallback(() => {
    setFailed(true);
    setWant3d(false);
    setRequested(false);
    setReady(false);
  }, []);

  // Keep showing the photo until the model is actually ready
  const show3d = want3d && ready;
  const loading = want3d && !ready && !failed;

  const toggle = () => {
    if (failed) return;
    if (!want3d) setRequested(true);
    setWant3d((value) => !value);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <div className="head-viewer">
      <div
        className={`head-viewer__stage ${show3d ? "head-viewer__stage--3d" : ""}`}
        onClick={toggle}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-pressed={show3d}
        aria-disabled={failed}
        aria-busy={loading}
        aria-label={
          show3d ? "Toon de foto in plaats van het 3D-model" : "Toon het 3D-model"
        }
      >
        {requested && (
          <ErrorBoundary onError={handleError}>
            <Suspense fallback={null}>
              <HeadScene
                visible={show3d}
                active={want3d}
                onReady={handleReady}
              />
            </Suspense>
          </ErrorBoundary>
        )}

        <div
          className={`head-viewer__picture-wrap ${show3d ? "" : "head-viewer__picture-wrap--visible"}`}
        >
          <img
            className="head-viewer__picture"
            src={profile}
            alt="Portret van Jurgen van Fraeijenhove"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>

      {/* Visible button on small screens, where hovering the photo is not possible */}
      <button
        type="button"
        className="head-viewer__toggle"
        onClick={toggle}
        disabled={failed}
        aria-busy={loading}
      >
        {getToggleLabel({ failed, loading, show3d })}
      </button>
    </div>
  );
}
