import '@fontsource-variable/plus-jakarta-sans'
import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import './style.css'

const root = document.querySelector('#app')!

// Production HTML is prerendered and gets hydrated; the dev server starts empty.
const app = root.hasChildNodes() ? createSSRApp(App) : createApp(App)

app.mount(root)
