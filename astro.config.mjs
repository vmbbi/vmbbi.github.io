// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import preact from "@astrojs/preact";

import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
  site: "https://vmbbi.is-a.dev",
  integrations: [preact(), mdx()],
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Minecraft",
      cssVariable: "--font-minecraft",
      options: {
        variants: [{
            src: ["./src/assets/fonts/Minecraft.woff2"],
            weight: "normal",
            style: "normal",
          },],
      },
    },
  ],
  redirects: {
        '/maven': {
            status: 302,
            destination: `browse/`,
        },
    },
});