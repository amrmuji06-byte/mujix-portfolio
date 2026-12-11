import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { existsSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

// The Download Resume button only renders when a resume PDF is present in
// public/ at build time, so a missing file can never ship a broken link.
const publicDir = fileURLToPath(new URL('./public', import.meta.url))
const resumeAvailable =
  existsSync(publicDir) &&
  readdirSync(publicDir).some((name) => /resume.*\.pdf$/i.test(name))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __RESUME_AVAILABLE__: JSON.stringify(resumeAvailable),
  },
})
