## Test Posthog Frontend Simple Application

### Follow these instructions to run the program using deployment.yaml and exposing the application via service.yaml

1. Install dependencies:

```bash
pnpm install
```

2. Run dev application:

```bash
pnpm dev
```

3. Open application at http://localhost:5173.

Alternatively, one can open the `test.html` file located at root. This file does register the associated users with the actual experiment creation.

### Experiment Configuration in Posthog

In order to create this application, I followed the steps stated in Posthog's official documentation: https://posthog.com/docs/experiments/installation/react?tab=Manual

In particular, I'm showcasing React's APIs, but I have tested with JavaScript's as well and still getting the same outcome. Unfortunately, only the HTML file is recording the users exposed to the experiment.

However, all $feature_flag_called events are being registered for both the React application and the HTML file. This is puzzling, because the experiment should associate and record these events automatically. There are no errors shown and we're able to initialize the Posthog client with both approaches and all relevant events are being captured and reflected in Posthog UI. The experiment itself, nevertheless, seems oblivious to these facts.

One can access the experiment in this URL: https://us.posthog.com/project/240335/experiments/188025

### HTML file

In order to run it, just update the following line with the `VITE_PUBLIC_POSTHOG_KEY` from the env file:

```ts
posthog.init("__POSTHOG_KEY_FROM_env__", {
  api_host: "https://us.i.posthog.com",
  debug: true,
});
```
