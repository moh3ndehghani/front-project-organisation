import tailwindcss from '@tailwindcss/vite'
import packageInfo from './package.json'

export default defineNuxtConfig({
  modules: ['@pinia/nuxt'],
  css: ['~/assets/main.css'],
  vite: { plugins: [tailwindcss()] },
  components: false,
  devtools: { enabled: false },
  runtimeConfig: {
    mockDataFile: '.data/students.json',
    mockSessionCookie: 'student_directory_' + packageInfo.name.replaceAll('-', '_'),
  },
  app: { head: { title: 'Student directory', meta: [{ name: 'theme-color', content: '#f7f8fc' }] } },
})
