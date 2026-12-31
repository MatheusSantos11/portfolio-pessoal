import { useEffect, useState } from 'react'
import { pessoa } from '../dados'

const secoes = [
  { id: 'projetos', nome: 'Projetos' },
  { id: 'trajetoria', nome: 'Trajetória' },
  { id: 'habilidades', nome: 'Habilidades' },
  { id: 'contato', nome: 'Contato' },
]

const posicao = (id: string) => document.getElementById(id)!.getBoundingClientRect()

// A última seção que já chegou ao terço de cima da tela.
// O contato fica no fim da página e não sobe até lá, então basta metade dele aparecer.
function secaoNaTela() {
  const contato = posicao('contato')
  if (contato.top + contato.height / 2 <= innerHeight) return 'contato'
  const linha = Math.min(innerHeight / 3, 320)
  return secoes.findLast(({ id }) => posicao(id).top <= linha)?.id
}

// O menu é um circuito de uma linha só: a chave fecha quando a pessoa sai do início,
// e a corrente vai até a seção que está na tela.
export function Topo() {
  const [atual, setAtual] = useState<string>()

  useEffect(() => {
    const atualizar = () => setAtual(secaoNaTela())
    atualizar()
    addEventListener('scroll', atualizar, { passive: true })
    addEventListener('resize', atualizar)
    return () => {
      removeEventListener('scroll', atualizar)
      removeEventListener('resize', atualizar)
    }
  }, [])

  return (
    <header className="topo">
      <div className="largura">
        <a className="marca" href="#top" aria-label={`${pessoa.nome}, voltar ao início`}>
          {pessoa.nome}
          <svg viewBox="0 0 36 20" aria-hidden="true">
            <path d="M5 10H31" />
            <circle cx="5" cy="10" r="3.75" />
            <circle cx="31" cy="10" r="3.75" />
          </svg>
        </a>
        <nav aria-label="Seções">
          {secoes.map(({ id, nome }) => (
            <a key={id} href={`#${id}`} aria-current={id === atual ? 'location' : undefined}>
              {nome}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
