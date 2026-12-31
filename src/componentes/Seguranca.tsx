import { pessoa } from '../dados'

const protecoes = [
  {
    titulo: 'Não carrega nada de fora',
    texto: 'Uma política de conteúdo (CSP) bloqueia scripts, fontes e imagens de outros sites.',
  },
  {
    titulo: 'Não coleta nada',
    texto: 'Sem cookies e sem rastreadores. O que você digita no painel não sai do navegador.',
  },
  {
    titulo: 'Não pode ser embutido',
    texto: 'Outra página não consegue abrir este site dentro dela para enganar o visitante.',
  },
]

export function Seguranca() {
  return (
    <section className="largura secao">
      <h2>Este site também se protege</h2>
      <ul className="protecoes">
        {protecoes.map(({ titulo, texto }) => (
          <li key={titulo}>
            <h3>{titulo}</h3>
            <p>{texto}</p>
          </li>
        ))}
      </ul>
      <p>
        Achou uma falha? O contato está no <a href="/.well-known/security.txt">security.txt</a>. O{' '}
        <a href={pessoa.repositorio}>código do site</a> é aberto.
      </p>
    </section>
  )
}
