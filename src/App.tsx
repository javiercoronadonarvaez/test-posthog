import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { useFeatureFlagVariantKey, usePostHog } from "@posthog/react";
import "./App.css";

function App() {
  const posthog = usePostHog();
  const variant = useFeatureFlagVariantKey("test-experiment");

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
      <button id="cta click" onClick={() => posthog.capture("cta clicked")}>
        {variant === "control" ? "Control CTA" : "Test CTA"}
      </button>
    </>
  );
}

export default App;
