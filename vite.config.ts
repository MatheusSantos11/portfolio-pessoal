import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { pessoa } from './src/dados'

export default defineConfig({
  plugins: [
    react(),
    {
      // As tags de compartilhamento precisam do endereço completo do site.
      name: 'endereco-do-site',
      transformIndexHtml: (html) => html.replaceAll('%ENDERECO%', pessoa.site),
    },
  ],
  build: {
    rolldownOptions: { input: ['index.html', 'curriculo.html'] },
  },
})
