// Used only at build time: renders the page to static HTML so search engines
// and link-preview bots see the content without running JavaScript.
import React from "react";
import { renderToString } from "react-dom/server";
import App from "components/App/App";

export function render() {
  return renderToString(<App />);
}
