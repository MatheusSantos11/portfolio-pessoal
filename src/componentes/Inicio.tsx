import { pessoa, resumoRapido } from '../dados'
import foto from '../imagens/foto.webp'
import { PainelLogin } from './PainelLogin'

export function Inicio() {
  return (
    <section className="inicio">
      <div className="largura inicio-colunas">
        <div className="apresentacao">
          <img src={foto} alt="Foto de Matheus Santos" width="104" height="104" />
          <h1>{pessoa.nome}</h1>
          <p className="lema">Do circuito ao código</p>
          <p className="objetivo">{pessoa.objetivo}</p>
          <p>
            Passei dois anos lendo diagramas elétricos e diagnosticando falhas no SENAI e na
            Bridgestone. Por isso, aqui um ataque de SQL Injection aparece como um circuito.
          </p>
          <div className="acoes">
            <a className="botao botao-principal" href={pessoa.curriculo} download>
              Baixar currículo
            </a>
            <a className="botao" href={pessoa.linkedin}>
              LinkedIn
            </a>
            <a className="botao" href={pessoa.github}>
              GitHub
            </a>
          </div>
        </div>
        <PainelLogin />
      </div>
      <dl className="largura resumo">
        {resumoRapido.map(({ rotulo, valor }) => (
          <div key={rotulo}>
            <dt>{rotulo}</dt>
            <dd>{valor}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
