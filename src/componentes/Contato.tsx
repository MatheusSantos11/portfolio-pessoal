import { pessoa } from '../dados'

export function Contato() {
  return (
    <footer id="contato" className="contato">
      <div className="largura">
        <h2>Vamos conversar?</h2>
        <p>Procuro estágio ou vaga júnior em cibersegurança, desenvolvimento ou infraestrutura.</p>
        <a className="email" href={`mailto:${pessoa.email}`}>
          {pessoa.email}
        </a>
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
    </footer>
  )
}
