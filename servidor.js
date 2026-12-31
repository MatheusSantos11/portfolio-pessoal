// Entrega o site pronto (pasta dist/) com os cabeçalhos de segurança.
import { createServer } from 'node:http'
import sirv from 'sirv'
import vercel from './vercel.json' with { type: 'json' }

const cabecalhos = vercel.headers[0].headers

const site = sirv('dist', {
  etag: true,
  setHeaders(resposta, caminho) {
    // Os arquivos de assets/ ganham outro nome a cada mudança, então podem ficar
    // guardados no navegador. O resto é conferido a cada visita.
    const guardar = caminho.startsWith('/assets/')
    resposta.setHeader('Cache-Control', guardar ? 'public, max-age=31536000, immutable' : 'no-cache')
  },
})

const servidor = createServer((pedido, resposta) => {
  for (const { key, value } of cabecalhos) resposta.setHeader(key, value)
  site(pedido, resposta, () => {
    resposta.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
    resposta.end('Página não encontrada.')
  })
})

// O Render informa a porta e precisa de acesso externo. No computador, o site só abre nele mesmo.
const { PORT } = process.env
servidor.listen(PORT ?? 4173, PORT ? '0.0.0.0' : 'localhost', () => {
  console.log(`Site no ar na porta ${servidor.address().port}`)
})
