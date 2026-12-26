import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'

/** Render the page to static HTML at build time. */
export function render(): Promise<string> {
  return renderToString(createSSRApp(App))
}
