import type { ReactNode } from 'react'
import {
  cursos,
  etiquetas,
  experiencia,
  formacao,
  idiomas,
  pessoa,
  projetosDesenvolvimento,
  projetosSeguranca,
} from '../dados'

// O telefone fica fora do site e do GitHub. Ele vem do arquivo .env.local e só
// aparece em /curriculo.html?telefone, para gerar a cópia enviada às vagas.
const telefone: string | undefined = new URLSearchParams(location.search).has('telefone')
  ? import.meta.env.VITE_TELEFONE
  : undefined

const [cursosSeguranca, outrosCursos] = cursos

// Desenhos do Feather Icons (licença MIT).
const icones = {
  cidade: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M9 10a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
  telefone:
    'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z',
  email:
    'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6',
  site: 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0 M2 12h20 M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z',
  linkedin:
    'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z M2 4a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
  github:
    'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22',
}

function Contato({ icone, children }: { icone: keyof typeof icones; children: ReactNode }) {
  return (
    <li>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={icones[icone]} />
      </svg>
      {children}
    </li>
  )
}

function Cursos({ titulo, itens }: { titulo: string; itens: (typeof cursos)[number]['itens'] }) {
  return (
    <section>
      <h2>{titulo}</h2>
      <ul className="cursos">
        {itens.map(({ nome, local, ano }) => (
          <li key={nome}>
            <h3>{nome}</h3>
            <p className="menor">
              {local} ({ano})
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

// Página usada para gerar o PDF: abra /curriculo.html e salve como PDF em A4.
// A coluna principal vem antes da lateral para o PDF ser lido na ordem certa.
export function Curriculo() {
  return (
    <main>
      <header>
        <h1>{pessoa.nomeCompleto}</h1>
        <p>{pessoa.titulo}</p>
        <ul>
          <Contato icone="cidade">{pessoa.cidade}</Contato>
          {telefone && <Contato icone="telefone">{telefone}</Contato>}
          <Contato icone="email">
            <a href={`mailto:${pessoa.email}`}>{pessoa.email}</a>
          </Contato>
          <Contato icone="site">
            <a href={pessoa.site}>Portfólio</a>
          </Contato>
          <Contato icone="linkedin">
            <a href={pessoa.linkedin}>LinkedIn</a>
          </Contato>
          <Contato icone="github">
            <a href={pessoa.github}>GitHub</a>
          </Contato>
        </ul>
      </header>

      <div className="principal">
        <section>
          <h2>Resumo profissional</h2>
          <p>{pessoa.resumo}</p>
        </section>

        <section>
          <h2>Experiência profissional</h2>
          <ul className="linha">
            <li>
              <h3>{experiencia.cargo}</h3>
              <p className="local">{experiencia.local}</p>
              <p className="menor">{experiencia.periodo}</p>
              <ul className="atividades">
                {experiencia.atividades.map((atividade) => (
                  <li key={atividade}>{atividade}</li>
                ))}
              </ul>
            </li>
          </ul>
        </section>

        <section>
          <h2>Projetos</h2>
          <ul className="linha">
            {[...projetosSeguranca, ...projetosDesenvolvimento].map((projeto) => (
              <li key={projeto.nome}>
                <h3>
                  <a href={projeto.codigo}>{projeto.nome}</a>
                </h3>
                <p>{projeto.descricao}</p>
                <p className="menor">{projeto.tecnologias.join(' · ')}</p>
              </li>
            ))}
          </ul>
        </section>

        <Cursos titulo="Cursos de segurança" itens={cursosSeguranca.itens} />
      </div>

      <div className="lateral">
        <section>
          <h2>Formação acadêmica</h2>
          <ul className="linha">
            {formacao.map(({ titulo, local, periodo }) => (
              <li key={titulo}>
                <h3>{titulo}</h3>
                <p className="local">{local}</p>
                <p className="menor">{periodo}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Habilidades</h2>
          {etiquetas.map(({ grupo, itens }) => (
            <div className="grupo" key={grupo}>
              <h3>{grupo}</h3>
              <ul className="etiquetas">
                {itens.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section>
          <h2>Idiomas</h2>
          <ul className="idiomas">
            {idiomas.map(({ idioma, nivel }) => (
              <li key={idioma}>
                <h3>{idioma}</h3>
                <p>{nivel}</p>
              </li>
            ))}
          </ul>
        </section>

        <Cursos titulo="Outros cursos" itens={outrosCursos.itens} />
      </div>
    </main>
  )
}
