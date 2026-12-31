import type { Database } from 'sql.js'
import enderecoWasm from 'sql.js/dist/sql-wasm.wasm?url'
import { prepararBanco } from './login'

let banco: Promise<Database> | undefined

// O SQLite só é baixado quando alguém usa a demonstração.
export function abrirBanco() {
  banco ??= import('sql.js')
    .then(({ default: iniciar }) => iniciar({ locateFile: () => enderecoWasm }))
    .then((SQL) => {
      const novo = new SQL.Database()
      prepararBanco(novo)
      return novo
    })
    .catch((erro) => {
      banco = undefined
      throw erro
    })
  return banco
}
