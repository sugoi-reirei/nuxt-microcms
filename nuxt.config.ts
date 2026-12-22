// サイト全体の設定（WordPressの functions.php に近い役割）
export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  telemetry: false,

  // ここに書いた値はサーバー側専用。ブラウザには送られない。
  // 実際の値は .env の NUXT_MICROCMS_... から自動で入る。
  runtimeConfig: {
    microcmsServiceDomain: '',
    microcmsApiKey: '',
  },

  css: ['~/assets/style.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'ja' },
      link: [
        { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/npm/water.css@2/out/light.css' },
      ],
    },
  },

  // 記事の取得に失敗したら、壊れたサイトを作らずに中断する
  nitro: { prerender: { failOnError: true } },
})
