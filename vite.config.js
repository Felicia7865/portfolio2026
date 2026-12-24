import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const page = (path) => fileURLToPath(new URL(path, import.meta.url))

// Each HTML page must be listed, or `npm run build` leaves it out
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: page('./index.html'),
        statdoctor: page('./statdoctor.html'),
        steadyself: page('./steadyself.html'),
        about: page ('./about.html'),
      },
    },
  },
})
