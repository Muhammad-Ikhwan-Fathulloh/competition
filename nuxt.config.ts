// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: false },
  // Di Netlify (NETLIFY=true saat build) pakai preset netlify; lokal tetap node-server (npm start).
  nitro: {
    preset: process.env.NETLIFY ? "netlify" : "node-server",
  },
  app: {
    head: {
      title: "competition",
      htmlAttrs: { lang: "id" },
      meta: [
        { name: "description", content: "Kumpulkan info lomba dan kompetisi nasional serta internasional." },
      ],
    },
  },
});
