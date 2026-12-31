import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import vercel from './vercel.json' with { type: 'json' }

// As tags de compartilhamento precisam do endereço completo do site.
// O Render e o Vercel informam esse endereço na hora do build.
const { RENDER_EXTERNAL_URL, VERCEL_PROJECT_PRODUCTION_URL: dominioVercel } = process.env
const enderecoDoSite = RENDER_EXTERNAL_URL ?? (dominioVercel ? `https://${dominioVercel}` : '')

// "npm run preview" usa os mesmos cabeçalhos de segurança da produção.
const cabecalhos = Object.fromEntries(
  vercel.headers[0].headers.map(({ key, value }) => [key, value]),
)

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'endereco-do-site',
      transformIndexHtml: (html) => html.replaceAll('%ENDERECO%', enderecoDoSite),
    },
  ],
  build: {
    rolldownOptions: { input: ['index.html', 'curriculo.html'] },
  },
  preview: { headers: cabecalhos },
})
