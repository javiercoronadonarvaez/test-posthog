import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { useFeatureFlagVariantKey, usePostHog } from "@posthog/react";
import "./App.css";

const FEATURE_FLAG_KEY = import.meta.env.VITE_FEATURE_FLAG_KEY;
const EXPERIMENT_EVENT = import.meta.env.VITE_EXPERIMENT_EVENT;

function App() {
  const posthog = usePostHog();
  const variant = useFeatureFlagVariantKey(FEATURE_FLAG_KEY);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React + Posthog Application</h1>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <button id="cta click" onClick={() => posthog.capture(EXPERIMENT_EVENT)}>
        {variant === "control" ? "Control CTA" : "Test CTA"}
      </button>
    </>
  );
}

export default App;
