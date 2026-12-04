/* ============================================================================
   IBLT — SERVIÇOS  (arquivo de conteúdo)
   ----------------------------------------------------------------------------
   COMO ADICIONAR UM SERVIÇO NOVO
   1. Copie um bloco inteiro abaixo (de "{" até "},") e cole no ponto da lista
      em que ele deve aparecer. A ordem daqui é a ordem do site.
   2. Troque os textos. Só "id", "titulo" e "resumo" são obrigatórios.
   3. Salve e suba este arquivo no GitHub. O cartão aparece sozinho em
      servicos.html, na home e no rodapé, e a página do serviço passa a existir
      em  servico.html?s=ID-DO-SERVICO

   CAMPOS
   id         endereço do serviço: só minúsculas, números e hífen, sem acento.
   titulo     nome que aparece no cartão e no topo da página.
   resumo     1 a 2 frases. Aparece no cartão e vira a descrição no Google.
   icone      um destes: edital, lei, pi, instituicao, equipe, parceria,
              digital, grafico, mapa, internacional.
   destaque   true = aparece na home (os 6 primeiros marcados).
   link       (opcional) se preenchido, o cartão abre essa página em vez da
              página padrão do serviço. Ex.: "mpe.html".
   paraQuem   (opcional) texto curto: a quem o serviço se destina.
   descricao  (opcional) lista de parágrafos.
   entregas   (opcional) lista do que o cliente recebe.
   fontes     (opcional) etiquetas: órgãos, leis, programas.
   whatsapp   (opcional) mensagem pronta do botão de WhatsApp.
   ============================================================================ */
window.IBLT_SERVICOS = [

  {
    id: "captacao-de-recursos",
    titulo: "Captação de recursos e escrita de editais",
    resumo: "Mapeamos a fonte de fomento certa e escrevemos a proposta de inovação, da ideia à submissão, em editais da FINEP, BNDES, FAPEMIG, FAPESP, EMBRAPII e CNPq.",
    icone: "edital",
    destaque: true,
    paraQuem: "Startups, deep techs, indústrias e empresas de base tecnológica que têm um projeto de inovação e precisam de recursos para executá-lo.",
    descricao: [
      "Um edital de inovação é avaliado por mérito técnico e por forma. Uma proposta com boa tecnologia e escrita frágil perde para uma proposta mediana bem estruturada. Nosso trabalho é fazer o seu projeto chegar ao avaliador com a densidade técnica, o orçamento e a governança que o edital exige.",
      "Começamos pelo diagnóstico de maturidade do projeto (FRL, Funding Readiness Level), escolhemos a modalidade adequada — subvenção econômica, recurso não reembolsável ou crédito subsidiado — e conduzimos a escrita e a submissão."
    ],
    entregas: [
      "Diagnóstico de prontidão do projeto para captação (FRL)",
      "Mapeamento de editais e linhas de financiamento aderentes",
      "Redação do projeto técnico, do plano de trabalho e do orçamento",
      "Revisão de aderência ao edital e acompanhamento da submissão",
      "Apoio na resposta a diligências e na defesa da proposta"
    ],
    fontes: ["FINEP", "BNDES", "FAPEMIG", "FAPESP", "EMBRAPII", "CNPq", "Centelha"],
    whatsapp: "Olá, quero conversar sobre captação de recursos e escrita de editais com o IBLT."
  },

  {
    id: "lei-do-bem",
    titulo: "Lei do Bem e incentivos fiscais à inovação",
    resumo: "Empresas do Lucro Real que investem em PD&I podem abater de 60% a 80% desses gastos do lucro tributável. Cuidamos do enquadramento dos projetos à prestação de contas ao MCTI.",
    icone: "lei",
    destaque: true,
    link: "lei-do-bem.html",
    paraQuem: "Empresas tributadas pelo Lucro Real que investem em pesquisa, desenvolvimento e inovação tecnológica.",
    descricao: [
      "A Lei do Bem permite reduzir a carga tributária de quem investe em PD&I, sem necessidade de aprovação prévia. O ponto crítico está no enquadramento: definir o que é, de fato, inovação tecnológica, documentar os projetos e prestar as informações anuais ao MCTI.",
      "Estruturamos esse processo de ponta a ponta, com olhar técnico e jurídico, para que o benefício seja aproveitado com lastro documental."
    ],
    entregas: [
      "Levantamento e enquadramento dos projetos de PD&I",
      "Organização dos dispêndios e da documentação de suporte",
      "Elaboração do relatório técnico dos projetos",
      "Preenchimento e transmissão do FORMP&D ao MCTI",
      "Acompanhamento do parecer, contestação e recurso"
    ],
    fontes: ["Lei 11.196/2005", "Decreto 5.798/2006", "MCTI", "FORMP&D", "Lucro Real", "PD&I"],
    whatsapp: "Olá, quero entender como minha empresa pode usar a Lei do Bem com o IBLT."
  },

  {
    id: "propriedade-intelectual",
    titulo: "Propriedade intelectual",
    resumo: "Proteção de patentes, marcas, programas de computador, desenhos industriais, bases de dados e cultivares — o ativo que dá lastro à sua proposta de fomento.",
    icone: "pi",
    destaque: true,
    paraQuem: "Empresas, pesquisadores e instituições que desenvolveram tecnologia, marca ou criação e querem protegê-la antes de divulgar, licenciar ou captar.",
    descricao: [
      "Ativos de propriedade intelectual bem caracterizados aumentam o mérito de um projeto de inovação e protegem o resultado do investimento. Atuamos da avaliação de registrabilidade ao depósito.",
      "Você pode começar agora, sem custo, pelos nossos diagnósticos de prontidão: responda as perguntas e baixe o resultado na hora."
    ],
    entregas: [
      "Avaliação de registrabilidade e estratégia de proteção",
      "Preparação da documentação para depósito no INPI ou no SNPC/MAPA",
      "Contratos de titularidade, cessão e confidencialidade (NDA)",
      "Integração dos ativos de PI à estratégia de captação"
    ],
    fontes: ["INPI", "SNPC/MAPA", "Patente", "Marca", "Software", "Desenho industrial", "Cultivar"],
    whatsapp: "Olá, quero conversar sobre proteção de propriedade intelectual com o IBLT."
  },

  {
    id: "ict-e-nit",
    titulo: "Estruturação de ICT, NIT e centros de P&D",
    resumo: "Apoio jurídico e técnico para constituir ou enquadrar Instituições Científicas, Tecnológicas e de Inovação (ICT) e estruturar Núcleos de Inovação Tecnológica.",
    icone: "instituicao",
    destaque: true,
    paraQuem: "Empresas, institutos e grupos que querem ter estrutura própria de pesquisa e acessar instrumentos do Marco Legal de Ciência, Tecnologia e Inovação.",
    descricao: [
      "Ter uma ICT ou um centro de P&D bem constituído abre acesso a instrumentos de fomento e a parcerias que não estão disponíveis para empresas comuns. Cuidamos do desenho institucional, do enquadramento legal e da política de inovação."
    ],
    entregas: [
      "Estudo de viabilidade e desenho institucional",
      "Enquadramento como ICT e adequação estatutária",
      "Política de inovação e de propriedade intelectual",
      "Estruturação do NIT e dos fluxos de transferência de tecnologia"
    ],
    fontes: ["Lei 10.973/2004", "Marco Legal de CT&I", "ICT", "NIT"],
    whatsapp: "Olá, quero conversar sobre estruturação de ICT ou NIT com o IBLT."
  },

  {
    id: "parcerias-universidade-empresa",
    titulo: "Parcerias universidade–empresa",
    resumo: "Conectamos empresas a grupos de pesquisa e estruturamos os acordos de cooperação que tornam o projeto elegível e competitivo nos editais.",
    icone: "parceria",
    destaque: true,
    paraQuem: "Empresas que precisam de competência científica para o projeto e pesquisadores que buscam um parceiro para levar a tecnologia ao mercado.",
    descricao: [
      "Boa parte dos editais valoriza, ou exige, a cooperação entre empresa e instituição de pesquisa. Atuamos na convergência da Tríplice Hélice — universidade, indústria e governo — para formar o arranjo certo e formalizá-lo."
    ],
    entregas: [
      "Identificação de grupos de pesquisa e parceiros aderentes",
      "Negociação e redação de acordos de cooperação e de PD&I",
      "Definição de titularidade e exploração dos resultados",
      "Aproximação com as fontes financiadoras"
    ],
    fontes: ["Tríplice Hélice", "ICTs", "Universidades", "EMBRAPII"],
    whatsapp: "Olá, quero conversar sobre parcerias universidade-empresa com o IBLT."
  },

  {
    id: "capacitacao-em-fomento",
    titulo: "Capacitação de equipes em fomento",
    resumo: "Qualificamos a equipe interna para identificar oportunidades, estruturar projetos e submeter propostas de inovação com autonomia.",
    icone: "equipe",
    destaque: true,
    paraQuem: "Empresas e instituições que querem criar capacidade própria e recorrente de captar recursos para inovação.",
    descricao: [
      "Captar uma vez é resultado; captar com consistência é capacidade. Treinamos a sua equipe na leitura de editais, na lógica de avaliação e na construção de propostas, usando os projetos reais da empresa."
    ],
    entregas: [
      "Oficinas práticas de leitura de editais e escrita de propostas",
      "Modelos e roteiros de projeto para uso interno",
      "Mentoria durante as primeiras submissões"
    ],
    fontes: ["Workshops", "Mentoria", "FRL"],
    whatsapp: "Olá, quero capacitar minha equipe em captação de recursos com o IBLT."
  },

  {
    id: "transformacao-digital-mpe",
    titulo: "Transformação digital para micro e pequenas empresas",
    resumo: "Site profissional e agente de IA no WhatsApp para MPEs venderem mais. Comece pelo diagnóstico gratuito de maturidade digital.",
    icone: "digital",
    destaque: false,
    link: "mpe.html"
  }

  /* ---- MODELO PARA COPIAR -------------------------------------------------
  ,{
    id: "nome-do-servico",
    titulo: "Nome do serviço",
    resumo: "Uma ou duas frases sobre o serviço.",
    icone: "grafico",
    destaque: false,
    paraQuem: "Para quem é.",
    descricao: ["Primeiro parágrafo.", "Segundo parágrafo."],
    entregas: ["Entrega 1", "Entrega 2"],
    fontes: ["Etiqueta 1", "Etiqueta 2"],
    whatsapp: "Olá, quero conversar sobre ... com o IBLT."
  }
  --------------------------------------------------------------------------- */
];
