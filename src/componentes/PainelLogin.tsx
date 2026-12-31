import { useRef, useState, type FormEvent } from 'react'
import { projetosSeguranca } from '../dados'
import { abrirBanco } from '../seguranca/banco'
import {
  ATAQUE,
  SENHA,
  USUARIO,
  tentarLogin,
  type Modo,
  type Resultado,
} from '../seguranca/login'
import { CircuitoLogin } from './CircuitoLogin'

function explicar(modo: Modo, resultado: Resultado, senha: string) {
  if (resultado.estado === 'erro') {
    return {
      titulo: 'O banco devolveu um erro de SQL.',
      texto: 'O texto digitado quebrou a consulta. Para um atacante, isso já indica uma falha.',
    }
  }
  if (resultado.estado === 'entrou' && !resultado.senhaConfere) {
    return {
      titulo: 'Entrou sem saber a senha.',
      texto:
        'O texto digitado virou parte do comando e abriu um caminho que não passa pela verificação.',
    }
  }
  if (resultado.estado === 'entrou') {
    return { titulo: 'Entrou com a senha certa.', texto: 'As duas chaves fecharam, como deveria ser.' }
  }
  if (modo === 'corrigido' && senha.includes("'")) {
    return {
      titulo: 'Acesso negado.',
      texto: 'O banco tratou o ataque como uma senha qualquer, e ela está errada.',
    }
  }
  return { titulo: 'Acesso negado.', texto: 'Usuário ou senha não conferem.' }
}

// Na versão vulnerável, o texto digitado aparece colado dentro do comando.
// Na corrigida, cada "?" recebe o valor separado, dentro de uma caixa.
function Valor({ modo, texto }: { modo: Modo; texto: string }) {
  if (modo === 'corrigido') {
    return (
      <>
        ? <b className="separado">{texto || 'vazio'}</b>
      </>
    )
  }
  return (
    <>
      '<b>{texto}</b>'
    </>
  )
}

export function PainelLogin() {
  const [modo, setModo] = useState<Modo>('vulneravel')
  const [usuario, setUsuario] = useState(USUARIO)
  const [senha, setSenha] = useState(ATAQUE)
  const [situacao, setSituacao] = useState<'parado' | 'carregando' | 'falhou' | Resultado>('parado')
  const tentativa = useRef(0)
  const opcaoCorrigida = useRef<HTMLInputElement>(null)
  const resultado = typeof situacao === 'object' ? situacao : null

  async function testar(novoModo: Modo) {
    const atual = ++tentativa.current
    setSituacao('carregando')
    let nova: typeof situacao
    try {
      nova = tentarLogin(await abrirBanco(), novoModo, usuario, senha)
    } catch {
      nova = 'falhou'
    }
    // Se a pessoa mudou os campos enquanto o banco carregava, esta resposta já não vale.
    if (atual === tentativa.current) setSituacao(nova)
  }

  function limparResultado() {
    tentativa.current++
    setSituacao('parado')
  }

  function enviar(evento: FormEvent) {
    evento.preventDefault()
    testar(modo)
  }

  // Trocar de versão repete o teste, para comparar com os mesmos dados.
  function trocarModo(novoModo: Modo) {
    setModo(novoModo)
    if (resultado) testar(novoModo)
  }

  // O botão some depois do clique, então o foco vai para a opção escolhida.
  function repetirNoCorrigido() {
    trocarModo('corrigido')
    opcaoCorrigida.current?.focus({ preventScroll: true })
  }

  function preencher(novaSenha: string) {
    setUsuario(USUARIO)
    setSenha(novaSenha)
    limparResultado()
  }

  const explicacao = resultado && explicar(modo, resultado, senha)
  const invadido = resultado?.estado === 'entrou' && !resultado.senhaConfere

  // Começa a baixar o banco quando a pessoa se aproxima do painel.
  const adiantar = () => void abrirBanco().catch(() => {})

  return (
    <section
      className="painel"
      aria-labelledby="titulo-painel"
      onPointerEnter={adiantar}
      onFocus={adiantar}
    >
      <h2 id="titulo-painel">Entre sem saber a senha</h2>

      <fieldset className="versoes">
        <legend className="so-leitor">Versão do login</legend>
        {(['vulneravel', 'corrigido'] as const).map((opcao) => (
          <label key={opcao}>
            <input
              ref={opcao === 'corrigido' ? opcaoCorrigida : undefined}
              type="radio"
              name="versao"
              checked={modo === opcao}
              onChange={() => trocarModo(opcao)}
            />
            <span>{opcao === 'vulneravel' ? 'Login vulnerável' : 'Login corrigido'}</span>
          </label>
        ))}
      </fieldset>

      <CircuitoLogin resultado={resultado} />

      <form onSubmit={enviar}>
        <label>
          Usuário
          <input
            value={usuario}
            maxLength={80}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            onChange={(e) => {
              setUsuario(e.target.value)
              limparResultado()
            }}
          />
        </label>
        <label>
          Senha
          <input
            value={senha}
            maxLength={80}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            onChange={(e) => {
              setSenha(e.target.value)
              limparResultado()
            }}
          />
        </label>
        <button type="submit" className="botao botao-principal">
          Entrar
        </button>
      </form>

      <p className="preencher">
        Preencher com:{' '}
        <button type="button" className="link" onClick={() => preencher(ATAQUE)}>
          ataque
        </button>{' '}
        <button type="button" className="link" onClick={() => preencher(SENHA)}>
          senha certa
        </button>
      </p>

      <p className={invadido ? 'veredito invadido' : 'veredito'}>
        <span role="status">
          {situacao === 'falhou' && (
            <>
              <strong>Não consegui carregar o banco de dados.</strong> Confira a conexão e tente de
              novo.
            </>
          )}
          {situacao === 'carregando' && 'Carregando o banco de dados…'}
          {situacao === 'parado' &&
            (senha === ATAQUE
              ? 'O ataque já está no campo de senha. Aperte Entrar e veja o que acontece no circuito.'
              : 'Aperte Entrar e veja o que acontece no circuito.')}
          {explicacao && (
            <>
              <strong>{explicacao.titulo}</strong> {explicacao.texto}
            </>
          )}
        </span>{' '}
        {invadido && (
          <button type="button" className="link" onClick={repetirNoCorrigido}>
            Repetir no login corrigido
          </button>
        )}
      </p>

      <pre className="consulta">
        <code>SELECT id FROM users</code>
        <code>
          WHERE username = <Valor modo={modo} texto={usuario} />
        </code>
        <code>
          AND password = <Valor modo={modo} texto={senha} />
        </code>
      </pre>

      <p className="nota">
        É um SQLite de verdade, com dados fictícios, rodando só no seu navegador.{' '}
        <a href={projetosSeguranca[0].codigo}>Ver o projeto original</a>
      </p>
    </section>
  )
}
