import type { Resultado } from '../seguranca/login'

// Um login é um circuito em série: usuário E senha precisam fechar.
// O "OR" do ataque cria um caminho em paralelo, que não passa por eles.
export function CircuitoLogin({ resultado }: { resultado: Resultado | null }) {
  const usuarioFechado = resultado?.usuarioExiste ?? false
  const senhaFechada = resultado?.senhaConfere ?? false
  const entrou = resultado?.estado === 'entrou'
  const desvio = entrou && !senhaFechada

  const classes = [
    'circuito',
    usuarioFechado && 'usuario-fechado',
    senhaFechada && 'senha-fechada',
    entrou && 'aceso',
    desvio && 'com-desvio',
  ]
    .filter(Boolean)
    .join(' ')

  const descricao = desvio
    ? 'Circuito do login: a chave da senha está aberta, mas um desvio liga a entrada direto ao acesso.'
    : entrou
      ? 'Circuito do login: as chaves de usuário e senha estão fechadas e o acesso está ligado.'
      : 'Circuito do login: o acesso está desligado.'

  return (
    <svg className={classes} viewBox="0 0 400 186" role="img" aria-label={descricao}>
      <g className="fio">
        <path d="M16 24V170M384 24V170" />
        <path d="M16 116H92M130 116H192M230 116H298M338 116H384" />
      </g>

      <g className="fio-desvio">
        <path d="M54 116V46H264V116" />
        <text x="159" y="34">
          desvio criado pelo ataque
        </text>
      </g>

      {desvio ? (
        <path className="corrente" pathLength="1" d="M16 116H54V46H264V116H384" />
      ) : entrou ? (
        <path className="corrente" pathLength="1" d="M16 116H384" />
      ) : null}

      <g className="chave chave-usuario">
        <path d="M92 116H130" />
        <circle cx="92" cy="116" r="4" />
        <circle cx="130" cy="116" r="4" />
        <text x="111" y="158">
          usuário
        </text>
      </g>
      <g className="chave chave-senha">
        <path d="M192 116H230" />
        <circle cx="192" cy="116" r="4" />
        <circle cx="230" cy="116" r="4" />
        <text x="211" y="158">
          senha
        </text>
      </g>

      <g className="lampada">
        <circle cx="318" cy="116" r="20" />
        <path d="M304 102l28 28M332 102l-28 28" />
        <text x="318" y="158">
          acesso
        </text>
      </g>
    </svg>
  )
}
