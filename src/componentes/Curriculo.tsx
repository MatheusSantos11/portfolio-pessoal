import {
  cursos,
  estudadas,
  experiencia,
  habilidades,
  pessoa,
  projetosDesenvolvimento,
  projetosSeguranca,
} from '../dados'

const semProtocolo = (endereco: string) => endereco.replace(/^https:\/\/(www\.)?/, '')

// Página usada para gerar o PDF: abra /curriculo e salve como PDF em A4.
export function Curriculo() {
  return (
    <main>
      <header>
        <h1>{pessoa.nomeCompleto}</h1>
        <p>
          {pessoa.cidade} · <a href={`mailto:${pessoa.email}`}>{pessoa.email}</a> ·{' '}
          <a href={pessoa.site}>{semProtocolo(pessoa.site)}</a>
        </p>
        <p>
          <a href={pessoa.linkedin}>{semProtocolo(pessoa.linkedin)}</a> ·{' '}
          <a href={pessoa.github}>{semProtocolo(pessoa.github)}</a>
        </p>
      </header>

      <section>
        <h2>Objetivo</h2>
        <p>Estágio ou vaga júnior em cibersegurança, desenvolvimento ou infraestrutura.</p>
      </section>

      <section>
        <h2>Experiência</h2>
        <h3>{experiencia.cargo}</h3>
        <p>{experiencia.periodo}</p>
        <ul>
          {experiencia.atividades.map((atividade) => (
            <li key={atividade}>{atividade}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Formação</h2>
        <ul>
          <li>Engenharia de Software, FIAP (conclusão prevista para 2028)</li>
          <li>Ensino Médio Técnico em Informática, ETIP (2024)</li>
          <li>Eletricista de Manutenção Eletroeletrônica, SENAI (2024)</li>
        </ul>
      </section>

      <section>
        <h2>Projetos</h2>
        {[...projetosSeguranca, ...projetosDesenvolvimento].map((projeto) => (
          <article key={projeto.nome}>
            <h3>
              <a href={projeto.codigo}>{projeto.nome}</a>
            </h3>
            <p>
              {projeto.descricao} <span>{projeto.tecnologias.join(', ')}.</span>
            </p>
          </article>
        ))}
      </section>

      <section>
        <h2>Conhecimentos</h2>
        <p>
          <b>Usados no trabalho, em projetos e no dia a dia:</b>{' '}
          {habilidades.map(({ tecnologia }) => tecnologia).join(', ')}.
        </p>
        <p>
          <b>Estudados:</b> {estudadas.join(', ')}.
        </p>
        <p>
          <b>Idiomas:</b> inglês avançado e espanhol básico.
        </p>
      </section>

      <section>
        <h2>Cursos</h2>
        {cursos.map(({ area, itens }) => (
          <p key={area}>
            <b>{area}:</b> {itens.join('; ')}.
          </p>
        ))}
      </section>
    </main>
  )
}
