export const ptBR = {
  meta: {
    title: 'MetisArch — Transforme o que você escreve em conhecimento que age',
    description:
      'Em vez de acumular arquivos esquecidos, o MetisArch mantém sua base viva: encontra o trecho certo na hora da dúvida, alerta sobre conflitos e nunca altera nada sem você aprovar — 100% local e sem lock-in.',
    keywords:
      'MetisArch, conhecimento ativo, base de conhecimento local, protocolo MCP, RAG local, revisão humana, Bibliotecária, privacidade local, Markdown',
    ogImageAlt: 'MetisArch — Transforme o que você escreve em conhecimento que age',
    locale: 'pt_BR',
  },
  nav: {
    products: 'Produto',
    security: 'Segurança',
    pricing: 'Planos',
    faq: 'Dúvidas',
    docs: 'Documentação',
    releases: 'Versões',
    download: 'Baixar grátis',
    langSwitch: 'EN',
    mega: {
      col1Title: 'Base ativa',
      col1Items: [
        { title: 'Preview interativo', desc: 'Veja busca, conferência e revisão em ação', href: '/#preview' },
        {
          title: 'Onde você já trabalha',
          desc: 'Conecte seu navegador, editores e assistentes de IA',
          href: '/#integrations',
        },
        {
          title: 'Markdown + Grafo',
          desc: 'Arquivos abertos com busca híbrida local',
          href: '/#integrations',
        },
      ],
      col2Title: 'Controle e segurança',
      col2Items: [
        { title: 'Alerta de conflito', desc: 'Compare novas ideias com o que já foi decidido', href: '/#showcase' },
        {
          title: 'Bibliotecária ativa',
          desc: 'Auditora que detecta conflitos e docs obsoletos',
          href: '/#showcase',
        },
        {
          title: 'Privacidade local',
          desc: 'Bloqueio de .env, mascaramento e tokens temporários',
          href: '/#security',
        },
      ],
      col3Title: 'Escala e comparação',
      col3Items: [
        { title: 'MetisArch vs. Notas', desc: 'Conhecimento ativo vs. arquivos parados', href: '/#compare' },
        { title: 'Reuniões e voz (Pro)', desc: 'Transcrição local direto para sua revisão', href: '/#pricing' },
        { title: 'Planos Básico e Pro', desc: 'Grátis local ou compartilhado em servidor próprio', href: '/#pricing' },
      ],
      featuredBadge: 'Conhecimento ativo • Local',
      featuredTitle: 'Escreva uma vez, use em qualquer lugar',
      featuredDesc:
        'Organize em Markdown no seu computador e deixe sua base agir no navegador, no chat ou nos seus assistentes sem duplicar docs.',
    },
  },
  hero: {
    badge: 'Conhecimento ativo • 100% local',
    title: 'Transforme o que você escreve em conhecimento que age.',
    lead: 'Em vez de acumular arquivos esquecidos, o MetisArch mantém sua base viva: encontra o trecho certo na hora da dúvida, alerta sobre conflitos e nunca altera nada sem você aprovar.',
    primaryCta: 'Baixar grátis',
    secondaryCta: 'Ver planos',
    trustLine: 'Windows • macOS • Linux • Docker · Grátis sem cartão · Seus arquivos ficam com você',
    previewTabs: {
      mcp: 'Busca precisa',
      audit: 'Conferência de regra',
      curation: 'Revisão humana',
    },
    preview: {
      mcp: {
        windowTitle: 'Consulta direta → MetisArch',
        badge: 'Fonte oficial',
        promptLabel: 'Pergunta',
        prompt: 'Qual é o prazo vigente para estorno automático de PIX?',
        statusText: '3 arquivos analisados em 0.18s · cache local',
        results: [
          {
            source: 'politica-estorno-pix.md',
            section: 'Seção 3.2 · Vigente',
            excerpt: 'Estorno automático permitido em até 30 dias corridos após a confirmação da transação.',
            status: 'hit',
          },
          {
            source: 'decisao-014-pagamentos.md',
            section: 'Decisão aprovada',
            excerpt: 'Acima de 30 dias, o fluxo exige aprovação manual do time de Risco via fila interna.',
            status: 'hit',
          },
          {
            source: 'manual-legado-2024.md',
            section: 'Obsoleto · descartado',
            excerpt: 'Descartado pelo filtro de relevância e recência antes de chegar à resposta.',
            status: 'miss',
          },
        ],
        footer: 'Resposta ancorada em 2 fontes oficiais · 0 segredos expostos',
      },
      audit: {
        windowTitle: 'Conferência ativa · Pagamentos',
        badge: 'Divergência detectada',
        diffFile: 'proposta-de-mudanca.md',
        diffOld: '- Regra vigente: estorno automático em até 30 dias',
        diffNew: '+ Alteração proposta: estorno automático em até 60 dias',
        alertTitle: 'Conflito com politica-estorno-pix.md (Seção 3.2)',
        alertBody:
          'A regra oficial em vigor fixa o limite em 30 dias corridos. Alterar para 60 dias exige revisão da decisão ou ajuste antes da aprovação.',
        actionLeft: '← Manter 30 dias',
        actionRight: 'Propor atualização na base',
        footer: 'Conferência executada antes da entrega · 100% local',
      },
      curation: {
        windowTitle: 'Bibliotecária · Fila de revisão',
        badge: 'Aguardando aprovação',
        oldLabel: 'Versão na base',
        oldTitle: 'politica-parcelamento.md',
        oldVal: 'Parcelamento padrão em até 6x sem juros no cartão.',
        newLabel: 'Nova proposta',
        newTitle: 'Capturada de reunião',
        newVal: 'Parcelamento padrão em até 12x para compras acima de R$ 300.',
        note: 'Diagnóstico da Bibliotecária: 1 conflito de prazo detectado · 2 docs sem uso há 90 dias.',
        btnApprove: 'Aprovar e atualizar base',
        btnReject: 'Descartar',
        footer: 'Nenhuma alteração é salva sem clique humano',
      },
    },
    downloadMenu: {
      versionBadge: 'v{{version}}',
      windows: 'Windows',
      windowsSub: 'Instalador (.exe)',
      mac: 'macOS',
      macSub: 'Instalador (.dmg)',
      linuxDeb: 'Linux (Debian / Ubuntu)',
      linuxDebSub: 'Pacote .deb',
      linuxAppImage: 'Linux (Universal)',
      linuxAppImageSub: 'Pacote .AppImage',
      docker: 'Servidor interno',
      dockerSub: 'Container Docker para compartilhamento',
    },
    dockerModal: {
      title: 'Executar no servidor interno',
      subtitle:
        'Implante o servidor central do MetisArch na sua própria infraestrutura usando o arquivo abaixo (requer licença Profissional ativa):',
      tabCompose: 'compose.yml',
      tabCli: 'Linha de comando',
      copyBtn: 'Copiar configuração',
      copiedBtn: 'Copiado',
      closeBtn: 'Fechar',
      licenseHint: 'O modo servidor interno requer uma chave do plano Profissional na variável METIS_LICENSE_KEY.',
      getLicenseBtn: 'Conhecer licença Profissional',
    },
  },
  integrations: {
    eyebrow: 'Onde você já trabalha',
    titleMain: 'Escreva uma vez.',
    titleMuted: 'Consulte em qualquer lugar.',
    subtitle:
      'Seus documentos continuam abertos no seu computador. O MetisArch faz a mesma base agir no navegador, nos seus editores e nos seus assistentes de IA.',
    clients: [
      { name: 'Claude Desktop & Code', tag: 'MCP' },
      { name: 'Cursor', tag: 'MCP' },
      { name: 'VS Code', tag: 'MCP' },
      { name: 'ChatGPT & Codex', tag: 'MCP' },
      { name: 'Gemini', tag: 'MCP' },
      { name: 'Chrome & Firefox', tag: 'Extensão' },
      { name: 'Chat & Editor visual', tag: 'Nativo' },
      { name: 'Sistemas internos', tag: 'API REST' },
    ],
    pillars: [
      {
        badge: 'Zero lock-in',
        title: 'Seus arquivos continuam sendo seus',
        desc: 'Sem formato preso ou banco fechado. Notas, regras e decisões seguem em Markdown legível, prontos para editar onde você quiser.',
      },
      {
        badge: 'Contexto conectado',
        title: 'Conhecimento conectado, não solto',
        desc: 'O MetisArch entende quando um documento depende do outro, para que a resposta nunca venha pela metade.',
      },
      {
        badge: 'Velocidade local',
        title: 'Rápido e local, sem custo extra',
        desc: 'A busca roda na sua própria máquina e devolve só o trecho que importa, sem estourar o contexto nem pagar API de busca.',
      },
    ],
  },
  showcase: {
    eyebrow: 'Do arquivo parado à ação',
    titleMain: 'Três formas de fazer',
    titleMuted: 'o que você escreve trabalhar por você.',
    subtitle: 'Da dúvida rápida à atualização da base, sem sair do seu fluxo e sem perder o controle.',
    cta: 'Baixar grátis',
    cards: [
      {
        step: '01 · Resposta exata',
        title: 'Receba só o trecho que vale hoje',
        desc: 'Pare de abrir cinco documentos para confirmar um detalhe.',
        bullets: [
          'Encontra prazos, regras e decisões em segundos.',
          'Descarta rascunhos antigos e texto fora de contexto antes da resposta.',
          'Mostra exatamente de qual arquivo e seção veio cada trecho.',
        ],
        cta: 'Baixar grátis',
        mockupTitle: 'Busca direta • Checkout & Pagamentos',
        mockupBadge: 'Fonte oficial',
        mockupQuery: 'Quando o sistema libera estorno automático de PIX?',
        mockupHits: [
          { title: 'politica-estorno-pix.md — Seção 3.2', tag: 'Vigente', status: 'hit' },
          { title: 'decisao-014-pagamentos.md — Exceções', tag: 'Aprovada', status: 'hit' },
          { title: 'rascunho-antigo-2024.md — Rascunho', tag: 'Descartado', status: 'miss' },
        ],
        mockupFooter: 'Entregue com citação exata da fonte oficial',
      },
      {
        step: '02 · Alerta de conflito',
        title: 'Descubra divergências antes de errar',
        desc: 'Sua documentação deixa de ser arquivo morto e passa a conferir cada mudança.',
        bullets: [
          'Compara novas ideias e propostas com o que já está decidido na sua base.',
          'Sinaliza desvios de prazo, limite ou critério antes que virem retrabalho.',
          'Separa projetos e temas em espaços isolados para nada se misturar.',
        ],
        cta: 'Ver segurança',
        mockupTitle: 'Conferência ativa • Pagamentos',
        mockupBadge: 'Divergência',
        mockupDiffOld: '− Regra vigente: estorno automático em até 30 dias',
        mockupDiffNew: '+ Alteração proposta: estorno automático em até 60 dias',
        mockupAlertTitle: 'Conflito com politica-estorno-pix.md',
        mockupAlertBody: 'A regra aprovada limita estorno automático a 30 dias corridos.',
        mockupFix: '✓ Ajuste a entrega ou envie a nova regra para revisão humana',
      },
      {
        step: '03 · Bibliotecária ativa',
        title: 'Base sempre viva — sem IA editando sozinha',
        desc: 'A Bibliotecária é a auditora do MetisArch: detecta contradições, arquivos esquecidos e organiza suas revisões.',
        bullets: [
          'Mostra o antes e o depois lado a lado antes de mudar qualquer linha.',
          'Aponta documentos que se contradizem ou que ninguém consulta há meses.',
          'Leva decisões de reuniões e transcrições direto para sua aprovação (Pro).',
        ],
        cta: 'Ver planos',
        mockupTitle: 'Bibliotecária • Fila de revisão',
        mockupBadge: 'Revisão humana',
        mockupOldLabel: 'Regra atual',
        mockupOldVal: 'Parcelamento em até 6x sem juros',
        mockupNewLabel: 'Nova proposta',
        mockupNewVal: 'Parcelamento em até 12x acima de R$ 300',
        mockupBtn: '✓ Aprovar atualização na base',
        mockupFooter: 'Diagnóstico: 1 conflito de regra e 2 documentos sem uso detectados',
      },
    ],
  },
  security: {
    eyebrow: 'Privacidade de verdade',
    titleMain: 'Sua base, suas regras,',
    titleMuted: 'no seu computador.',
    subtitle: 'O que você escreve e consulta nunca precisa ir para a nuvem de terceiros.',
    items: [
      {
        title: 'Bloqueio automático de arquivos sensíveis',
        desc: 'Arquivos como .env, chaves privadas e certificados são barrados antes mesmo de entrar no índice local.',
      },
      {
        title: 'Mascaramento de credenciais',
        desc: 'Qualquer segredo detectado em texto é mascarado automaticamente antes de ser entregue a um assistente de IA.',
      },
      {
        title: 'Tokens com expiração configurável',
        desc: 'A extensão de navegador e os clientes MCP usam tokens pessoais com validade definida e revogação imediata.',
      },
      {
        title: 'Local-first ou Docker interno',
        desc: 'Comece offline no seu computador. Quando quiser compartilhar com outras pessoas, suba na sua própria infraestrutura.',
      },
    ],
  },
  comparison: {
    eyebrow: 'Comparativo',
    titleMain: 'Por que o MetisArch',
    titleMuted: 'em vez de só guardar notas ou usar a memória dos chats',
    subtitle: 'Anotar é o primeiro passo. O MetisArch é o que faz suas anotações agirem com precisão e controle.',
    colCriteria: 'Critério',
    colMetis: 'MetisArch',
    colOther: 'Apps de nota passivos e chats',
    rows: [
      {
        criteria: 'Papel na rotina',
        metis: 'Age na hora da dúvida e confere mudanças',
        other: 'Fica parado até você lembrar de abrir e ler',
      },
      {
        criteria: 'Posse dos dados',
        metis: 'Arquivos Markdown locais, sem lock-in',
        other: 'Nuvem proprietária ou resumos opacos',
      },
      {
        criteria: 'Onde funciona',
        metis: 'Mesma base no navegador, editores e assistentes',
        other: 'Preso em uma única janela ou aplicativo',
      },
      {
        criteria: 'Precisão',
        metis: 'Só o trecho vigente, com citação da fonte',
        other: 'Busca cheia de ruído ou resposta inventada',
      },
      {
        criteria: 'Conflitos e revisão',
        metis: 'Aprovação lado a lado + alertas da Bibliotecária',
        other: 'Docs velhos se acumulam sem nenhum aviso',
      },
      {
        criteria: 'Reuniões e voz (Pro)',
        metis: 'Transcrição e ditado direto para sua revisão',
        other: 'Notas soltas desconectadas da base',
      },
    ],
  },
  pricing: {
    eyebrow: 'Planos',
    title: 'Comece grátis. Amplie quando fizer sentido.',
    subtitle:
      'Tudo o que você precisa para uso individual, sem prazo de expiração. Licença Profissional quando quiser escalar e compartilhar.',
    free: {
      name: 'Básico',
      badge: 'Individual',
      price: 'Grátis',
      period: 'para sempre · sem cartão',
      desc: 'Para transformar suas notas, regras e documentos em uma base viva no seu computador.',
      f1: '1 workspace com até 5 projetos vinculados',
      f2: 'Motor local na sua máquina (sem custo de API de busca)',
      f3: 'Consulta no navegador, editores e assistentes compatíveis com MCP',
      f4: 'Conferência de alterações contra suas regras vigentes',
      f5: 'Revisão humana em 1 clique e alertas da Bibliotecária',
      cta: 'Baixar MetisArch grátis',
    },
    pro: {
      name: 'Profissional',
      badge: 'Escala & Servidor próprio',
      price: 'Sob consulta',
      period: 'licença na página de checkout',
      desc: 'Para projetos ilimitados, sincronização compartilhada e servidor próprio em Docker.',
      f1: 'Workspaces e projetos ilimitados',
      f2: 'Sincronização da base oficial por repositório compartilhado',
      f3: 'Servidor interno em Docker na sua infraestrutura',
      f4: 'Comparador visual de versões e controle de conflitos',
      f5: 'Tokens com expiração e registro de consultas',
      f6: 'Reuniões & voz: transcrição local, ditado e leitura em voz alta (TTS)',
      cta: 'Ver licença e valor',
    },
  },
  faq: {
    eyebrow: 'Dúvidas Frequentes',
    title: 'Perguntas e respostas',
    items: [
      {
        q: 'Preciso reescrever minha documentação do zero?',
        a: 'Não. Você aproveita os arquivos Markdown e documentos que já existem hoje e registra novas decisões aos poucos conforme o seu fluxo avança.',
      },
      {
        q: 'A Bibliotecária altera meus arquivos sozinha?',
        a: 'Nunca. Ela atua como auditora em segundo plano: detecta contradições entre regras, sugere índices e aponta arquivos sem uso. Qualquer alteração entra na fila visual lado a lado e só é salva após sua aprovação.',
      },
      {
        q: 'Como funciona a segurança com a extensão e os assistentes de IA?',
        a: 'Tudo roda na sua máquina ou no seu servidor interno. Arquivos sensíveis (como .env e chaves privadas) são bloqueados na entrada, credenciais são mascaradas antes de qualquer resposta e a extensão usa tokens com expiração configurável.',
      },
      {
        q: 'Posso compartilhar minha base com outras pessoas?',
        a: 'Sim. No plano Profissional, você sincroniza a base aprovada por um repositório compartilhado ou hospeda no seu próprio servidor em Docker, mantendo todos na mesma versão.',
      },
      {
        q: 'Como entram transcrição de reuniões, ditado e leitura por voz?',
        a: 'Esses recursos fazem parte do plano Profissional. A captura de áudio transcreve reuniões localmente direto para sua revisão, o ditado por voz funciona na extensão, chat e editor, e a leitura (TTS) roda localmente (quando suportado) ou com chave de API própria.',
      },
      {
        q: 'O plano Básico expira ou exige cartão de crédito?',
        a: 'Não. O plano Básico é gratuito sem limite de tempo para uso individual, com execução local completa, 1 workspace, até 5 projetos vinculados, revisão humana e alertas da Bibliotecária.',
      },
    ],
  },
  footer: {
    topTitle: 'Faça o que você escreve trabalhar por você.',
    topSubtitle: 'Sem nuvem obrigatória. Sem lock-in. Comece grátis em minutos no seu computador.',
    ctaPrimary: 'Baixar MetisArch grátis',
    ctaSecondary: 'Ver documentação',
    story:
      'Na mitologia grega, Mêtis (Μῆτις) representa a sabedoria prática e o conselho estratégico — unida à Arquitetura para manter o conhecimento oficial sempre vivo no momento da decisão.',
    rights: 'Todos os direitos reservados.',
    col1Title: 'Produto',
    col2Title: 'Explorar',
    col3Title: 'Downloads',
    col4Title: 'MetisArch',
    links: {
      pillars: 'Integrações',
      showcase: 'Como funciona',
      security: 'Segurança',
      pricing: 'Planos',
      compare: 'Comparativo',
      faq: 'Dúvidas frequentes',
      license: 'Licença Profissional',
      releases: 'Histórico de versões',
      llms: 'llms.txt',
      switchLang: 'Switch to English',
    },
  },
  docs: {
    metaTitle: 'Documentação — MetisArch',
    metaDesc:
      'Guia prático de uso do MetisArch: workspaces, conexão com assistentes de IA, extensão de navegador, VS Code, recursos de voz e segurança.',
    badge: 'Documentação Oficial',
    title: 'Guia completo do MetisArch',
    lead: 'Aprenda passo a passo como organizar sua base de conhecimento local, conectar seus assistentes de IA, consultar regras direto no navegador e no editor de código.',
    sidebarTitle: 'Nesta página',
    sections: [
      {
        id: 'visao-geral',
        tag: '01 • VISÃO GERAL',
        navLabel: 'Como o MetisArch funciona',
        title: 'Uma única fonte oficial para equipe e IA',
        paragraphs: [
          'Em muitas equipes, regras de negócio ficam espalhadas em documentos antigos, chats e planilhas enquanto os projetos avançam todos os dias. Isso gera retrabalho e respostas imprecisas quando alguém — ou uma IA — consulta uma regra desatualizada.',
          'O MetisArch reúne sua documentação em Markdown e o contexto dos seus projetos em um ambiente local rápido, entregando apenas o trecho vigente e exato da fonte oficial.',
        ],
        cards: [
          {
            title: 'Respostas precisas',
            body: 'Cruza palavras exatas, sentido da pergunta e relação entre documentos para entregar apenas o trecho relevante, com citação da origem.',
          },
          {
            title: 'Sempre atualizado',
            body: 'Quando seus arquivos mudam, apenas o conteúdo alterado é atualizado no índice local, mantendo a consulta instantânea.',
          },
          {
            title: 'Privacidade real',
            body: 'Tudo roda na sua máquina ou no servidor interno da empresa, mantendo controle total sobre documentos e código.',
          },
          {
            title: 'Desktop ou Servidor Interno',
            body: 'Use no computador no dia a dia (Windows, macOS e Linux) ou implante em servidor compartilhado para toda a equipe.',
          },
        ],
      },
      {
        id: 'workspaces-regras',
        tag: '02 • WORKSPACES E CURADORIA',
        navLabel: 'Workspaces e revisão humana',
        title: 'Workspaces, Dicionário e Revisão Humana',
        paragraphs: [
          'No MetisArch, cada área ou produto fica organizado em seu próprio Workspace. Isso garante que regras de faturamento, pagamentos ou atendimento nunca se misturem nas buscas.',
        ],
        subsections: [
          {
            title: 'Como criar e organizar um Workspace',
            steps: [
              'Abra a aba Workspaces e crie um novo espaço informando nome e descrição.',
              'Vincule pastas locais ou repositórios da equipe para indexar documentos e arquivos do projeto.',
              'Adicione siglas e termos internos no Dicionário para que buscas por apelidos do negócio encontrem os documentos certos.',
            ],
          },
          {
            title: 'Fila de Aprovação e Bibliotecária',
            bullets: [
              'Sugestões e rascunhos enviados pela extensão ou por transcrição nunca sobrescrevem documentos oficiais sem aviso.',
              'Toda atualização passa por uma fila de revisão humana com comparação lado a lado do antes e depois.',
              'A Bibliotecária identifica possíveis contradições entre regras e aponta documentos sem uso, sempre aguardando sua aprovação.',
            ],
          },
        ],
      },
      {
        id: 'conectar-ide-mcp',
        tag: '03 • ASSISTENTES DE IA (MCP)',
        navLabel: 'Conectar assistentes (MCP)',
        title: 'Conectando Cursor, Claude, VS Code e outros assistentes',
        paragraphs: [
          'O MetisArch disponibiliza um servidor compatível com o padrão aberto MCP (Model Context Protocol) na porta padrão 3030. Assim, seu assistente de IA consulta automaticamente as regras vigentes antes de sugerir alterações.',
        ],
        cards: [
          {
            title: 'Consulta de conhecimento',
            body: 'Permite que o assistente busque regras de negócio, documentação técnica e anexos vinculados ao projeto antes de implementar qualquer mudança.',
          },
          {
            title: 'Conferência de impacto',
            body: 'Compara mudanças propostas contra as regras em vigor e alerta quando uma alteração pode violar políticas ou prazos da base.',
          },
        ],
        steps: [
          'No MetisArch Desktop, acesse MCP → Segurança, escolha a validade desejada para o token e clique em Gerar token.',
          'Na tela Início, copie o bloco de configuração pronto para o seu workspace.',
          'Cole nas configurações MCP da sua ferramenta de IA (Cursor, Claude, Antigravity ou VS Code).',
        ],
        code: `{
  "servers": {
    "metisarch": {
      "type": "http",
      "url": "http://127.0.0.1:3030/<workspace>?project=<projeto>",
      "headers": {
        "Authorization": "Bearer \${input:metisarch-token}"
      }
    }
  }
}`,
        callout:
          'Dica: as consultas respondem a partir da base local já indexada, garantindo respostas rápidas sem travar seu editor.',
      },
      {
        id: 'extensao-navegador',
        tag: '04 • EXTENSÃO DE NAVEGADOR',
        navLabel: 'Chrome, Brave, Edge e Firefox',
        title: 'Extensão de Navegador: Consulta, Notas e Áudio',
        paragraphs: [
          'Com a extensão instalada no Chrome, Brave, Edge ou Firefox, você consulta documentos oficiais sem sair da página em que está trabalhando — seja pelo menu rápido ou pelo painel lateral fixo.',
        ],
        subsections: [
          {
            title: 'Conexão rápida em 1 passo',
            steps: [
              'No MetisArch Desktop, abra MCP → Segurança e clique em "Copiar pareamento (Extensão)".',
              'Nas Configurações da extensão no navegador, cole o código copiado no campo Token ou Endpoint.',
              'Os dados de conexão são preenchidos automaticamente. Clique em Salvar para validar.',
            ],
          },
          {
            title: 'O que você pode fazer na extensão',
            bullets: [
              'Pesquisa e leitura: encontre qualquer regra no workspace ativo e leia o documento completo formatado.',
              'Criar novas notas: redija rascunhos diretamente no editor integrado (com suporte a ditado por voz no plano Profissional) e salve ou envie para revisão.',
              'Ouvir documentos (Pro): reproduza o conteúdo em voz alta com destaque sincronizado no texto.',
              'Capturar áudio de abas (Pro): grave reuniões, aulas ou vídeos da aba ativa, revise a transcrição e envie para a fila de aprovação no Desktop.',
            ],
          },
        ],
      },
      {
        id: 'extensao-vscode',
        tag: '05 • EXTENSÃO DO VS CODE',
        navLabel: 'Extensão do VS Code',
        title: 'Regras de negócio direto no editor de código',
        paragraphs: [
          'A extensão para VS Code traz o contexto das regras de produto para dentro do código, evitando que você precise alternar de janela para entender decisões antigas.',
        ],
        cards: [
          {
            title: 'Conexão automática',
            body: 'Ao abrir um projeto já vinculado no Desktop, a extensão reconhece o repositório e conecta automaticamente.',
          },
          {
            title: 'Conexão manual ou rápida',
            body: 'Pela paleta de comandos ("MetisArch: Configurar Conexão"), você também pode informar a URL do projeto ou colar o código de pareamento do Desktop.',
          },
        ],
        bullets: [
          'Hover inteligente: passe o mouse sobre trechos marcados na margem do editor para ler a regra vinculada.',
          'Busca rápida no editor: pesquise na base pela paleta de comandos ou clicando com o botão direito sobre um trecho selecionado.',
          'Configuração MCP em 1 clique: gere a configuração MCP do workspace com prompt protegido para o token.',
        ],
      },
      {
        id: 'voz-e-audio',
        tag: '06 • ÁUDIO, DITADO E VOZ (PRO)',
        navLabel: 'Áudio, ditado e voz',
        title: 'Transcrição local, ditado e leitura por voz',
        paragraphs: [
          'No plano Profissional, o MetisArch conta com recursos completos de voz e áudio tanto no aplicativo Desktop quanto na extensão de navegador.',
        ],
        cards: [
          {
            title: 'Modo Local',
            body: 'Executa transcrição e leitura por voz diretamente no seu computador quando compatível com o hardware, sem depender de serviços externos.',
          },
          {
            title: 'Provedor Externo (Chave própria)',
            body: 'Conecte sua própria chave de API nas configurações para escolher entre diferentes modelos de voz, comparando custo estimado, formatos aceitos e velocidade.',
          },
        ],
        bullets: [
          'Filtro inteligente de silêncio: pausas longas são ignoradas automaticamente durante a captura para manter a transcrição limpa.',
          'Ajuste automático de formato: o MetisArch seleciona o formato de áudio compatível com o modelo de voz escolhido.',
        ],
      },
      {
        id: 'seguranca-suporte',
        tag: '07 • SEGURANÇA, LICENÇA E SUPORTE',
        navLabel: 'Segurança e suporte',
        title: 'Proteção de dados, licenças e atendimento',
        paragraphs: [
          'O MetisArch foi desenhado para manter documentos, credenciais e código sob seu controle em todas as etapas.',
        ],
        subsections: [
          {
            title: 'Privacidade e proteção',
            bullets: [
              'Arquivos sensíveis (como variáveis de ambiente e chaves privadas) são bloqueados automaticamente na indexação.',
              'Chaves de API e tokens são armazenados com a proteção nativa do sistema operacional e do navegador, nunca expostos em endereços de URL.',
            ],
          },
          {
            title: 'Licença Profissional e suporte',
            bullets: [
              'Ative sua licença em Configurações → Licença inserindo sua chave. Você pode desvincular um dispositivo ou gerenciar sua assinatura pela mesma tela.',
              'Precisa de ajuda? Em Configurações → Geral → Diagnóstico de Suporte, clique em "Copiar diagnóstico" para gerar um resumo técnico seguro (sem tokens ou chaves) para enviar ao suporte.',
            ],
          },
        ],
      },
    ],
  },
}
