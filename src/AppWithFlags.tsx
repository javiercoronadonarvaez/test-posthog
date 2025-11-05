import { useEffect, useState } from "react";
import App from "./App";
import posthog from "posthog-js";

export default function AppWithFlags() {
  const [flagsReady, setFlagsReady] = useState(false);

  useEffect(() => {
    posthog.onFeatureFlags(() => {
      setFlagsReady(true);
    });
  }, []);

  if (!flagsReady) return <div>Loading...</div>;
  return <App />;
}
