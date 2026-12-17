import { defineConfig } from 'astro/config'
import vue from '@astrojs/vue'

export default defineConfig({
  site: 'https://portfolio.clydesavvy.workers.dev',
  trailingSlash: 'ignore',
  // Inline the small stylesheet so the first paint doesn't wait on a CSS request.
  build: { inlineStylesheets: 'always' },
  integrations: [vue()],
})
