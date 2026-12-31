import initSqlJs, { type Database } from 'sql.js'
import { beforeAll, expect, test } from 'vitest'
import { ATAQUE, SENHA, USUARIO, prepararBanco, tentarLogin } from './login'

let banco: Database

beforeAll(async () => {
  const SQL = await initSqlJs()
  banco = new SQL.Database()
  prepararBanco(banco)
})

test('a senha certa entra nas duas versões', () => {
  expect(tentarLogin(banco, 'vulneravel', USUARIO, SENHA).estado).toBe('entrou')
  expect(tentarLogin(banco, 'corrigido', USUARIO, SENHA).estado).toBe('entrou')
})

test('uma senha errada comum é negada nas duas versões', () => {
  expect(tentarLogin(banco, 'vulneravel', USUARIO, '123').estado).toBe('negado')
  expect(tentarLogin(banco, 'corrigido', USUARIO, '123').estado).toBe('negado')
})

test.each([
  ['OR na senha', USUARIO, ATAQUE],
  ['comentário no usuário', "aluna' --", ''],
  ['UNION na senha', 'ninguem', "' UNION SELECT 1 --"],
])('%s: passa na vulnerável e é barrado na corrigida', (_, usuario, senha) => {
  const vulneravel = tentarLogin(banco, 'vulneravel', usuario, senha)
  expect(vulneravel).toMatchObject({ estado: 'entrou', senhaConfere: false })
  expect(tentarLogin(banco, 'corrigido', usuario, senha).estado).toBe('negado')
})

test('uma aspa solta quebra só a versão vulnerável', () => {
  expect(tentarLogin(banco, 'vulneravel', USUARIO, "'").estado).toBe('erro')
  expect(tentarLogin(banco, 'corrigido', USUARIO, "'").estado).toBe('negado')
})

test('o ataque não consegue apagar a tabela', () => {
  tentarLogin(banco, 'vulneravel', USUARIO, "'; DROP TABLE users; --")
  expect(tentarLogin(banco, 'corrigido', USUARIO, SENHA).estado).toBe('entrou')
})
