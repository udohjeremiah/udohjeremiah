import { defineEcConfig } from "astro-expressive-code";

import { pluginError } from "./plugins/plugin-error.js";

export default defineEcConfig({
  plugins: [pluginError()],
  themes: ["ayu-dark"],
});
