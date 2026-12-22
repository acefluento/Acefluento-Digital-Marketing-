export default {
  target: 'static',

  head: {
    htmlAttrs: { lang: 'en' },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'format-detection', content: 'telephone=no' },
      { name: 'theme-color', content: '#0F172A' },
      { hid: 'og:type', property: 'og:type', content: 'website' },
      { hid: 'og:site_name', property: 'og:site_name', content: 'Acefluento' },
      { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    ],
    link: [
      // Favicons
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
      { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
      { rel: 'manifest', href: '/site.webmanifest' },

      // Fonts
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap',
      },
    ],

    script: [
      {
        type: 'application/ld+json',
        hid: 'org-schema',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Acefluento',
          url: 'https://www.acefluento.com/',
          logo: 'https://www.acefluento.com/logo.png',
          telephone: '+12164908383',
          email: 'hello@acefluento.com',
        }),
      },

      { src: 'https://www.googletagmanager.com/gtag/js?id=G-4MQGGBPE9B', async: true },
      {
        hid: 'gtag',
        innerHTML: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-4MQGGBPE9B');`,
      },
    ],

    __dangerouslyDisableSanitizersByTagID: {
      gtag: ['innerHTML'],
      'org-schema': ['innerHTML'],
    },
  },
  css: ['~/assets/css/main.css'],

  plugins: ['~/plugins/animations.client.js'],

  components: true,

  buildModules: ['@nuxt/typescript-build', '@nuxtjs/tailwindcss'],

  modules: ['@nuxtjs/axios'],

  axios: { baseURL: '/' },

  build: {},

  telemetry: false,
}
