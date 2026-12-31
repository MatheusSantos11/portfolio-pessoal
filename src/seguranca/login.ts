import type { Database } from 'sql.js'

// Mesmo exemplo do projeto GuardAI (examples/app.py e examples/app_fixed.py),
// reescrito em TypeScript para rodar no navegador.

export const USUARIO = 'aluna'
export const SENHA = 'senha-de-laboratorio'
export const ATAQUE = "' OR '1'='1"

export type Modo = 'vulneravel' | 'corrigido'

export type Resultado = {
  estado: 'entrou' | 'negado' | 'erro'
  usuarioExiste: boolean
  senhaConfere: boolean
}

export function prepararBanco(banco: Database) {
  banco.run('CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT, password TEXT)')
  banco.run('INSERT INTO users (username, password) VALUES (?, ?)', [USUARIO, SENHA])
}

// VULNERÁVEL de propósito: o texto digitado vira parte do comando SQL.
export function consultaVulneravel(usuario: string, senha: string) {
  return `SELECT id FROM users WHERE username = '${usuario}' AND password = '${senha}'`
}

// Corrigida: o comando é fixo e os valores viajam separados dele.
export const CONSULTA_CORRIGIDA = 'SELECT id FROM users WHERE username = ? AND password = ?'

function encontrou(banco: Database, sql: string, valores: string[] = []) {
  const comando = banco.prepare(sql)
  try {
    comando.bind(valores)
    return comando.step()
  } finally {
    comando.free()
  }
}

export function tentarLogin(
  banco: Database,
  modo: Modo,
  usuario: string,
  senha: string,
): Resultado {
  const usuarioExiste = encontrou(banco, 'SELECT id FROM users WHERE username = ?', [usuario])
  const senhaConfere = encontrou(banco, CONSULTA_CORRIGIDA, [usuario, senha])

  if (modo === 'corrigido') {
    return { estado: senhaConfere ? 'entrou' : 'negado', usuarioExiste, senhaConfere }
  }

  try {
    const entrou = encontrou(banco, consultaVulneravel(usuario, senha))
    return { estado: entrou ? 'entrou' : 'negado', usuarioExiste, senhaConfere }
  } catch {
    return { estado: 'erro', usuarioExiste, senhaConfere }
  }
}
