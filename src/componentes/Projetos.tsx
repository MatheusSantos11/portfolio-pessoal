import {
  projetosDesenvolvimento,
  projetosSeguranca,
  type Projeto,
} from '../dados'
import circuito from '../imagens/circuito-passa-a-bola.webp'

function Fluxo({ etapas }: { etapas: string[] }) {
  return (
    <ol className="fluxo">
      {etapas.map((etapa) => (
        <li key={etapa}>{etapa}</li>
      ))}
    </ol>
  )
}

function Terminal({ saida }: { saida: string }) {
  return (
    <figure className="terminal">
      <pre>
        {saida.split('\n').map((linha) => (
          <code key={linha} className={linha.startsWith('$ ') ? 'comando' : undefined}>
            {linha}
          </code>
        ))}
      </pre>
      <figcaption>Saída resumida</figcaption>
    </figure>
  )
}

function ItemProjeto({ projeto }: { projeto: Projeto }) {
  return (
    <article className="projeto">
      <div>
        <h4>{projeto.nome}</h4>
        <p className="contexto">{projeto.contexto}</p>
        <a href={projeto.codigo}>
          Ver código no GitHub<span className="so-leitor">: {projeto.nome}</span>
        </a>
      </div>
      <div className="projeto-texto">
        <p>{projeto.descricao}</p>
        <p>{projeto.destaque}</p>
        {projeto.terminal && <Terminal saida={projeto.terminal} />}
        {projeto.fluxo && <Fluxo etapas={projeto.fluxo} />}
        {projeto.imagem === 'circuito' && (
          <img
            src={circuito}
            alt="Simulação do circuito: sensor ultrassônico HC-SR04 ligado a uma placa ESP32"
            width="420"
            height="312"
            loading="lazy"
          />
        )}
        <p className="tecnologias">{projeto.tecnologias.join(' · ')}</p>
      </div>
    </article>
  )
}

export function Projetos() {
  return (
    <section id="projetos" className="largura secao">
      <h2>Projetos</h2>
      <h3>Cibersegurança</h3>
      {projetosSeguranca.map((projeto) => (
        <ItemProjeto key={projeto.nome} projeto={projeto} />
      ))}
      <h3>Desenvolvimento e hardware</h3>
      {projetosDesenvolvimento.map((projeto) => (
        <ItemProjeto key={projeto.nome} projeto={projeto} />
      ))}
    </section>
  )
}
