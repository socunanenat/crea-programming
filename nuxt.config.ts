export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@comark/vue',
  ],

  devtools: {
    enabled: true,
  },

  css: ['~/assets/css/main.css'],

  ui: {
    eslint: {
      rules: {
        'no-unknown-classes': 'error',
        'no-conflicting-classes': 'error',
        'no-palette-colors': 'error',
      },
    },
  },

  routeRules: {
    '/': { prerender: true },
  },

  compatibilityDate: '2026-06-30',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs',
      },
    },
  },

  ssr: false,

  runtimeConfig: {
    neon: {
      dbUrl: process.env.NUXT_NEON_DB_URL,
    },
    public: {
      neon: {
        apiUrl: process.env.NUXT_PUBLIC_NEON_API_URL,
        authUrl: process.env.NUXT_PUBLIC_NEON_AUTH_URL,
        jwksUrl: process.env.NUXT_PUBLIC_NEON_JWKS_URL,
      },
    },
  },
});
