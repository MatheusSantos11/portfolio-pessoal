import { cursos, estudadas, habilidades, trajetoria } from '../dados'

export function Sobre() {
  return (
    <>
      <section id="trajetoria" className="faixa">
        <div className="largura secao">
          <h2>Trajetória</h2>
          <ol className="trajetoria">
            {trajetoria.map(({ titulo, local, texto }) => (
              <li key={titulo}>
                <h3>{titulo}</h3>
                <p className="contexto">{local}</p>
                <p>{texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="habilidades" className="largura secao">
        <h2>Habilidades</h2>
        <p className="abertura">Onde já usei cada uma.</p>
        <dl className="habilidades">
          {habilidades.map(({ tecnologia, onde }) => (
            <div key={tecnologia}>
              <dt>{tecnologia}</dt>
              <dd>{onde}</dd>
            </div>
          ))}
        </dl>
        <p>
          <strong>Também estudei:</strong> {estudadas.join(', ')}.
        </p>

        <div className="cursos">
          {cursos.map(({ area, itens }) => (
            <div key={area}>
              <h3>Cursos de {area.toLowerCase()}</h3>
              <ul>
                {itens.map(({ nome, local }) => (
                  <li key={nome}>
                    {nome} ({local})
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
