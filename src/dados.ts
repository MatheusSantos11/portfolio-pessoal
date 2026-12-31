// Todo o conteúdo do site e do currículo fica aqui.
// Para atualizar um texto, curso ou projeto, edite só este arquivo.

const github = 'https://github.com/MatheusSantos11'

export const pessoa = {
  nome: 'Matheus Santos',
  nomeCompleto: 'Matheus Santos de Oliveira',
  cidade: 'Santo André, SP',
  email: 'Matheus.soliveira11@hotmail.com',
  linkedin: 'https://www.linkedin.com/in/matheus-santos-809a43225',
  github,
  site: 'https://portfolio-cybersec-dd5a.onrender.com',
  repositorio: `${github}/portfolio-pessoal`,
  curriculo: '/curriculo-matheus-santos.pdf',
  objetivo:
    'Estudo Engenharia de Software na FIAP e procuro estágio ou vaga júnior em cibersegurança. Também me interesso por desenvolvimento e infraestrutura.',
}

export const resumoRapido = [
  { rotulo: 'Onde', valor: 'Santo André, SP' },
  { rotulo: 'Formação', valor: 'Engenharia de Software, FIAP (até 2028)' },
  { rotulo: 'Experiência', valor: '2 anos como Jovem Aprendiz na Bridgestone' },
  { rotulo: 'Idiomas', valor: 'Inglês avançado e espanhol básico' },
]

export const experiencia = {
  cargo: 'Jovem Aprendiz, SENAI / Bridgestone',
  periodo: 'Janeiro de 2023 a dezembro de 2024',
  atividades: [
    'Diagnóstico de falhas, interpretação de diagramas elétricos e automação de sistemas industriais.',
    'Desenvolvimento de rotinas e lógica de programação em C++, Python e C#.',
    'Análise de dados em Excel e Power BI e apoio a atividades operacionais.',
    'Resolução de problemas técnicos em equipe, seguindo as normas de segurança.',
  ],
}

export type Projeto = {
  nome: string
  contexto: string
  descricao: string
  destaque: string
  tecnologias: string[]
  // Etapas do sistema, ligadas por um fio.
  fluxo?: string[]
  // Saída resumida do programa. Linhas com "$ " são comandos.
  terminal?: string
  imagem?: 'circuito'
  codigo: string
}

export const projetosSeguranca: Projeto[] = [
  {
    nome: 'Mentor de AppSec para agente de IA',
    contexto: 'Projeto individual, desafio da DIO, 2026',
    descricao:
      'Extensão que ensina um agente de IA a agir como mentor de segurança. Antes de responder, ele confirma a autorização, pergunta sobre o ambiente, estima o risco e explica a correção.',
    destaque:
      'O login do painel no topo desta página vem daqui: há uma versão vulnerável, uma corrigida e testes automatizados da correção.',
    tecnologias: ['Python', 'SQLite', 'SQL Injection', 'Testes automatizados'],
    terminal: `$ python -m unittest discover -s tests -v
test_credenciais_invalidas ... ok
test_credenciais_validas ... ok
test_entrada_com_aspas_e_tratada_como_dado ... ok
test_tabela_permanece_disponivel ... ok`,
    codigo: `${github}/GuardAI-Agente-Inteligente-para-Ciberseguran-a-e-An-lise-de-Vulnerabilidades`,
  },
  {
    nome: 'Laboratório de ransomware simulado',
    contexto: 'Projeto individual, desafio da DIO, 2026',
    descricao:
      'Criptografa e recupera dois arquivos fictícios para mostrar como um ransomware age e por que backup e proteção de chaves importam.',
    destaque:
      'O programa só mexe na pasta de teste, e um teste automatizado confere se os arquivos voltam idênticos.',
    tecnologias: ['Python', 'Criptografia simétrica (Fernet)', 'Testes automatizados'],
    terminal: `$ python src/ransomware_simulado.py criptografar
Arquivo de teste criptografado: documento_teste.txt.labcrypt
Arquivo de teste criptografado: anotacoes_teste.txt.labcrypt
$ python src/ransomware_simulado.py recuperar
Recuperado: documento_teste.txt
Recuperado: anotacoes_teste.txt`,
    codigo: `${github}/Simulando-um-Malware-de-Captura-de-Dados-Simples-em-Python-e-Aprendendo-a-se-Proteger`,
  },
]

export const projetosDesenvolvimento: Projeto[] = [
  {
    nome: 'Passa a Bola',
    contexto: 'Equipe de 4 pessoas, FIAP, 2025',
    descricao:
      'Conta passes com um sensor ultrassônico e mostra o resultado em um painel, em tempo real.',
    destaque:
      'A contagem é feita no próprio ESP32, e só o resultado vai para a rede. A velocidade exibida é simulada.',
    tecnologias: ['ESP32 (C++)', 'MQTT', 'Node-RED', 'Flask'],
    fluxo: ['Sensor', 'ESP32', 'MQTT', 'Node-RED', 'Flask'],
    imagem: 'circuito',
    codigo: `${github}/sprint-4-passa-a-bola-arduino`,
  },
  {
    nome: 'Estação Inteligente de Economia de Energia',
    contexto: 'Equipe de 3 pessoas, FIAP, 2025',
    descricao:
      'Mede luz e presença em uma sala para ajudar a encontrar desperdício de energia elétrica.',
    destaque: 'Os dados aparecem em um painel no Node-RED e em gráficos ao vivo feitos em Python.',
    tecnologias: ['ESP32 (C++)', 'MQTT', 'Node-RED', 'Python', 'Pandas'],
    fluxo: ['Sensores de luz e presença', 'ESP32', 'MQTT', 'Painel e gráficos'],
    codigo: `${github}/GS-Edge`,
  },
  {
    nome: 'Future Work',
    contexto: 'Equipe de 3 pessoas, FIAP, 2025',
    descricao: 'Aplicação web de networking, com perfis, projetos e certificados.',
    destaque:
      'Fiz a barra de pesquisa, os temas claro e escuro, a seção de projetos, a janela de certificados e ajustes para celular.',
    tecnologias: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    codigo: `${github}/Gs-Future-Work`,
  },
]

export const trajetoria = [
  {
    titulo: 'Eletricista de Manutenção Eletroeletrônica',
    local: 'SENAI, 2024',
    texto: 'Circuitos, eletricidade e eletrônica: a base de tudo que veio depois.',
  },
  {
    titulo: 'Jovem Aprendiz',
    local: 'Bridgestone, jan. de 2023 a dez. de 2024',
    texto: 'Diagnóstico de falhas, diagramas elétricos e automação industrial, com rotinas em C++, Python e C#.',
  },
  {
    titulo: 'Técnico em Informática',
    local: 'ETIP, 2024',
    texto: 'Ensino médio técnico, com a base de lógica de programação.',
  },
  {
    titulo: 'Engenharia de Software',
    local: 'FIAP, conclusão em 2028',
    texto: 'Projetos em equipe com web, sensores e dados.',
  },
  {
    titulo: 'Cibersegurança',
    local: 'FIAP e DIO, desde 2026',
    texto: 'Cursos de perícia forense e segurança de dados, e laboratórios práticos em Python.',
  },
]

export const habilidades = [
  { tecnologia: 'Python', onde: 'Laboratórios de segurança, gráficos ao vivo e API em Flask' },
  { tecnologia: 'SQL', onde: 'Consultas parametrizadas contra SQL Injection' },
  { tecnologia: 'React e TypeScript', onde: 'Future Work e este site' },
  { tecnologia: 'C++', onde: 'Programas para ESP32 com sensores e rotinas como Jovem Aprendiz' },
  { tecnologia: 'C#', onde: 'Rotinas como Jovem Aprendiz e curso da Alura' },
  { tecnologia: 'Excel e Power BI', onde: 'Análise de dados como Jovem Aprendiz e curso do SENAI' },
  { tecnologia: 'MQTT e Node-RED', onde: 'Passa a Bola e Estação de Energia' },
  { tecnologia: 'Linux', onde: 'Ubuntu no dia a dia e um servidor Umbrel em casa' },
  { tecnologia: 'Git e GitHub', onde: 'Todos os projetos desta página' },
]

export const estudadas = ['Java', 'Node.js', 'Google Cloud', 'Docker']

export const cursos = [
  {
    area: 'Segurança',
    itens: [
      'Segurança de Dados (FIAP)',
      'Perícia Forense em Defesa Cibernética (FIAP)',
      'Cybersecurity Hacker Skills (FIAP)',
      'Cybersecurity (FIAP)',
      'Biohacking, Deep Web e Criptografia (FIAP)',
    ],
  },
  {
    area: 'Nuvem, código e dados',
    itens: [
      'Google Associate Cloud Engineer, curso da Alura em parceria com o Google',
      'Desenvolvimento C# (Alura)',
      'Análise de Dados e Power BI (SENAI)',
      'Ética na Inteligência Artificial (SENAI)',
    ],
  },
]
