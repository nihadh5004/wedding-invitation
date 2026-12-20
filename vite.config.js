import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const site = env.VITE_SITE_URL || env.URL || env.VERCEL_PROJECT_PRODUCTION_URL;
  const origin = site ? new URL(site.includes("://") ? site : "https://" + site).origin : "";
  return {
    plugins: [{
      name: "invitation-preview",
      transformIndexHtml(html) {
        return html.replaceAll('content="/wedding-preview.png"', 'content="' + origin + '/wedding-preview.png"');
      },
    }],
  };
});
