import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import vercel from '../../vercel.json'

test('Render e Vercel enviam os mesmos cabeçalhos de segurança', () => {
  const render = readFileSync('render.yaml', 'utf8').matchAll(/name: (.+)\r?\n +value: "(.+)"/g)
  const cabecalhos = Array.from(render, ([, key, value]) => ({ key, value }))
  expect(cabecalhos).toEqual(vercel.headers[0].headers)
})
