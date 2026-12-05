import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

function copyImagesPlugin() {
  return {
    name: 'copy-images-to-dist',
    closeBundle() {
      const src = path.resolve(process.cwd(), 'images')
      const dest = path.resolve(process.cwd(), 'dist', 'images')
      if (!fs.existsSync(src)) return
      fs.mkdirSync(dest, { recursive: true })
      for (const file of fs.readdirSync(src)) {
        if (/\.(jpg|jpeg|png|webp|svg)$/i.test(file)) {
          fs.copyFileSync(path.join(src, file), path.join(dest, file))
        }
      }
      const revealSrc = path.resolve(process.cwd(), 'logo-reveal.html')
      const revealDest = path.resolve(process.cwd(), 'dist', 'logo-reveal.html')
      if (fs.existsSync(revealSrc)) {
        fs.copyFileSync(revealSrc, revealDest)
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), copyImagesPlugin()],
  test: {
    environment: 'jsdom',
    environmentOptions: { jsdom: { url: 'http://localhost', pretendToBeVisual: true } },
    include: ['src/**/*.test.tsx'],
    setupFiles: ['./src/testSetup.ts'],
    restoreMocks: true,
  },
})
