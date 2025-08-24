export default defineNuxtConfig({
  css: [
    './assets/styles/main.css'  // ~ 대신 ./ 사용
  ],
  modules: [
    '@pinia/nuxt',
    '@nuxtjs/tailwindcss',
    '@vueuse/nuxt'
  ]
})