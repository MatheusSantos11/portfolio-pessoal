# Portfólio de Matheus Santos

Site pessoal com foco em cibersegurança. Mostra projetos, trajetória e uma demonstração de SQL Injection que roda no navegador.

**No ar:** https://portfolio-cybersec-dd5a.onrender.com

## A demonstração

O topo da página tem um login com duas versões, baseado no projeto [GuardAI](https://github.com/MatheusSantos11/GuardAI-Agente-Inteligente-para-Ciberseguran-a-e-An-lise-de-Vulnerabilidades):

- **Vulnerável:** o texto digitado é colado dentro do comando SQL. Com `' OR '1'='1` no campo de senha, o login aceita sem a senha certa.
- **Corrigida:** o comando é fixo e os valores são enviados separados (consulta parametrizada). O mesmo texto vira só uma senha errada.

O circuito desenha essa lógica. `AND` são chaves em série, e o `OR` do ataque é um caminho em paralelo que não passa por elas.

O banco é um SQLite real ([sql.js](https://github.com/sql-js/sql.js)) com um usuário fictício. Nada do que é digitado sai do navegador. O código está em [`src/seguranca/login.ts`](src/seguranca/login.ts), e os testes, em [`login.test.ts`](src/seguranca/login.test.ts).

## Segurança do site

Os cabeçalhos ficam em [`vercel.json`](vercel.json), e o [`servidor.js`](servidor.js) envia os mesmos no Render: política de conteúdo (CSP) sem fontes externas, bloqueio de uso em iframe e HTTPS obrigatório. O site não usa cookies nem rastreadores.

## Como rodar

Requer Node.js 22 ou mais novo.

```bash
npm install
npm run dev      # desenvolvimento
npm test         # testes da demonstração
npm run build    # versão final, em dist/
npm start        # abre a versão final com os cabeçalhos de segurança
```

## Como publicar

O site roda no Render como Web Service, com esta configuração:

| Campo | Valor |
| --- | --- |
| Root Directory | vazio |
| Runtime | Node |
| Build Command | `npm ci && npm run build` |
| Start Command | `npm start` |

Depois de juntar uma mudança na `main`, publique no painel do Render: **Manual Deploy → Deploy latest commit**.

## Como atualizar

- **Textos, projetos e cursos:** edite [`src/dados.ts`](src/dados.ts). O site e o currículo usam o mesmo arquivo.
- **Currículo em PDF:** com `npm run dev` aberto, acesse `/curriculo.html`, salve em PDF (A4, sem cabeçalho nem rodapé) e substitua `public/curriculo-matheus-santos.pdf`.
- **Cópia com telefone, para enviar às vagas:** crie o arquivo `.env.local` com `VITE_TELEFONE=(11) 90000-0000`, acesse `/curriculo.html?telefone` e salve o PDF fora do projeto. O número não vai para o site nem para o GitHub.
- **`security.txt`:** renove a data `Expires` em `public/.well-known/security.txt` antes de 30/12/2027.

## Versão anterior

A pasta [`cyber/`](cyber) guarda a primeira versão do portfólio, feita em Python com Dash e Plotly para um trabalho da FIAP. Os números do gráfico dessa versão são ilustrativos.
