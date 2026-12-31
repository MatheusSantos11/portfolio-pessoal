import { Contato } from './componentes/Contato'
import { Inicio } from './componentes/Inicio'
import { Projetos } from './componentes/Projetos'
import { Seguranca } from './componentes/Seguranca'
import { Sobre } from './componentes/Sobre'
import { Topo } from './componentes/Topo'

export function App() {
  return (
    <>
      <a className="pular" href="#conteudo">
        Ir para o conteúdo
      </a>
      <Topo />
      <main id="conteudo">
        <Inicio />
        <Projetos />
        <Sobre />
        <Seguranca />
      </main>
      <Contato />
    </>
  )
}
