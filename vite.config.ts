import {defineConfig} from 'vite'
export default defineConfig({base:'./', build:{ assetsInlineLimit:32_000_000, cssCodeSplit:false, chunkSizeWarningLimit:3500, target:'es2022', modulePreload:false }})
