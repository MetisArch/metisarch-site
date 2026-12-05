export const ptBR = {
  meta: {
    title: 'MetisArch — Sua base de conhecimento, conectada ao seu dia a dia',
    description:
      'Organize o conhecimento da sua equipe em uma base local, consulte o trecho exato pela extensão de navegador, chat ou assistentes de IA e conte com revisão humana, Bibliotecária e recursos de áudio e voz no plano Profissional.',
    keywords:
      'MetisArch, base de conhecimento local, extensão de navegador, transcrição local, ditado por voz, leitura por voz, TTS, protocolo MCP, API REST, privacidade local, Bibliotecária',
    ogImageAlt: 'MetisArch — Sua base de conhecimento, conectada ao seu dia a dia',
    locale: 'pt_BR',
  },
  nav: {
    products: 'Produto',
    workflows: 'Rotinas',
    pricing: 'Planos',
    faq: 'Dúvidas',
    releases: 'Versões',
    download: 'Baixar grátis',
    langSwitch: 'EN',
    mega: {
      col1Title: 'Base e consulta',
      col1Items: [
        { title: 'Precisão na resposta', desc: 'Apenas o trecho exato da fonte oficial', href: '#pillars' },
        {
          title: 'Extensão e assistentes',
          desc: 'Chrome, Firefox, Claude, Cursor, VS Code e Chat',
          href: '#integrations',
        },
        {
          title: 'Markdown e Grafo',
          desc: 'Arquivos abertos com grafo de relações e re-ranking',
          href: '#integrations',
        },
      ],
      col2Title: 'Curadoria e segurança',
      col2Items: [
        { title: 'Conferência de regras', desc: 'Confronte mudanças antes que gerem retrabalho', href: '#showcase' },
        {
          title: 'Bibliotecária',
          desc: 'Detecta contradições e organiza revisões lado a lado',
          href: '#showcase',
        },
        {
          title: 'MetisArch vs. Chats',
          desc: 'Compare com pastas soltas e memórias presas',
          href: '#compare',
        },
      ],
      col3Title: 'Equipes e voz',
      col3Items: [
        {
          title: 'Áudio, ditado e voz (Pro)',
          desc: 'Transcrição local, gravador e leitura em voz alta',
          href: '#workflows',
        },
        { title: 'Servidor Docker', desc: 'Implantação headless na sua infraestrutura', href: '#workflows' },
        { title: 'Planos Básico e Pro', desc: 'Uso individual gratuito ou licença para equipes', href: '#pricing' },
      ],
      featuredBadge: 'Base local • v0.1.2',
      featuredTitle: 'Mesma pergunta, qualquer ferramenta',
      featuredDesc:
        'Organize uma vez em Markdown e consulte na extensão, no editor TipTap, no chat ou via MCP sem duplicar documentos.',
    },
  },
  hero: {
    partnerPrefix: 'Base de conhecimento local',
    partnerBadge: 'Privacidade real',
    title: 'Sua base de conhecimento, conectada ao seu dia a dia.',
    lead: 'Organize o conhecimento da sua equipe uma única vez em um ambiente local e consulte o trecho exato pela extensão de navegador, chat integrado, editor ou assistentes de IA — com captura de áudio e leitura por voz no plano Profissional.',
    orbital: [
      {
        label: 'Fonte oficial',
        tag: 'Precisão na resposta',
        text: 'Entrega apenas o trecho vigente da fonte oficial, sem obrigar ninguém a ler manuais inteiros.',
      },
      {
        label: 'Em qualquer ferramenta',
        tag: 'Uma única base',
        text: 'Consulte no navegador, no chat ou nos seus assistentes de IA sem duplicar documentos.',
      },
      {
        label: 'Revisão humana',
        tag: 'Bibliotecária ativa',
        text: 'Conflitos entre regras são sinalizados antes de virar retrabalho, sempre sob sua aprovação.',
      },
      {
        label: 'Privacidade local',
        tag: 'Μῆτις • Sabedoria prática',
        text: 'Execução na sua máquina ou no servidor da empresa, mantendo total controle dos seus dados.',
      },
    ],
    primaryCta: 'Baixar grátis',
    secondaryCta: 'Ver planos',
    reviewSummary: 'Roda na sua máquina ou no seu servidor interno • v0.1.2',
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
      dockerSub: 'Implantação em container para equipes',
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
      getLicenseBtn: 'Adquirir licença Profissional',
    },
  },
  pillars: {
    items: [
      {
        title: 'Precisão na resposta',
        desc: 'Entrega apenas o trecho exato da fonte oficial, sem obrigar ninguém a ler documentos inteiros.',
      },
      {
        title: 'Uma base, vários usos',
        desc: 'Organize a documentação uma vez e consulte pela extensão de navegador, chat do Metis, editor ou assistentes de IA.',
      },
      {
        title: 'Privacidade e segurança',
        desc: 'Roda na sua máquina ou servidor interno, com tokens de acesso com expiração configurável e proteção contra dados sensíveis.',
      },
      {
        title: 'Base sempre atualizada',
        desc: 'Novas regras passam por aprovação humana, e a Bibliotecária aponta conflitos entre documentos e arquivos esquecidos sem alterar nada sozinha.',
      },
      {
        title: 'Escopo separado por frente',
        desc: 'Cada equipe ou produto mantém suas próprias políticas isoladas, sem misturar regras de projetos diferentes.',
      },
      {
        title: 'Equipes, áudio e voz',
        desc: 'Compartilhe no servidor interno e conte no plano Profissional com transcrição local, ditado por voz e leitura em voz alta.',
      },
    ],
  },
  showcase: {
    title: 'Como o MetisArch entra na sua rotina',
    cta: 'Ver como funciona',
    cards: [
      {
        title: 'Receba apenas o trecho que importa',
        bullets: [
          'Localiza cláusulas, prazos e procedimentos sem exigir a leitura de manuais inteiros.',
          'Mostra exatamente de qual contrato ou política comercial veio a resposta.',
          'Funciona pela extensão de navegador, no chat integrado, no editor visual e nos seus assistentes de IA.',
        ],
        cta: 'Ver rotinas',
        mockupTitle: 'Consulta direta • Política comercial',
        mockupBadge: 'Fonte oficial',
        mockupQuery: 'Qual o prazo oficial para cancelamento sem multa?',
        mockupHits: [
          { title: 'Política Comercial 2026 — Seção 3.2', tag: 'Trecho exato', status: 'hit' },
          { title: 'Contrato Padrão — Cláusula 8.1', tag: 'Cláusula vigente', status: 'hit' },
          { title: 'Assuntos fora do tema da pergunta', tag: 'Descartado por relevância', status: 'miss' },
        ],
        mockupFooter: 'Orientação entregue com citação da fonte oficial',
      },
      {
        title: 'Evite decisões baseadas em documento velho',
        bullets: [
          'Confronta mudanças propostas com contratos, manuais e regras internas em vigor.',
          'Sinaliza desvios de prazo, limite ou procedimento antes que gerem retrabalho.',
          'Aponta o documento exato que precisa ser seguido ou atualizado.',
        ],
        cta: 'Tirar dúvidas',
        mockupTitle: 'Conferência ativa • Regras vigentes',
        mockupBadge: 'Divergência encontrada',
        mockupDiffOld: '− Regra vigente: estorno em até 30 dias',
        mockupDiffNew: '+ Alteração proposta: estorno em até 60 dias',
        mockupAlertTitle: 'Conflito com Política Comercial 2026',
        mockupAlertBody: 'A política vigente estabelece o limite de 30 dias corridos para estorno automático.',
        mockupFix: '✓ Ajuste a entrega ou envie a nova regra para revisão humana',
      },
      {
        title: 'Deixe a Bibliotecária cuidar da organização',
        bullets: [
          'Novas decisões passam por comparação visual lado a lado antes de atualizar a base.',
          'A Bibliotecária detecta conflitos entre documentos, sugere índices e aponta arquivos sem uso.',
          'Nenhuma edição é feita sozinha pela IA: você tem a palavra final em cada atualização.',
        ],
        cta: 'Ver plano Profissional',
        mockupTitle: 'Bibliotecária • Fila de revisão',
        mockupBadge: 'Revisão humana',
        mockupOldLabel: 'Regra anterior',
        mockupOldVal: 'Parcelamento em até 6 vezes',
        mockupNewLabel: 'Nova proposta',
        mockupNewVal: 'Parcelamento em até 12 vezes',
        mockupBtn: '✓ Aprovar atualização na base',
        mockupFooter: 'Diagnóstico da Bibliotecária: 1 conflito de prazo e 2 arquivos sem uso detectados',
      },
    ],
  },
  workflows: {
    titleMain: 'Como você ganha tempo',
    titleMuted: 'no dia a dia com o MetisArch',
    subtitle:
      'Seja para organizar seus próprios projetos ou alinhar uma equipe inteira, com menos retrabalho e mais segurança.',
    items: [
      {
        category: 'Produtividade',
        title: 'Respostas oficiais direto onde você trabalha',
        summary: 'Consulte suas notas, contratos e manuais no navegador ou nos assistentes de IA em segundos.',
        steps: [
          'Reúna documentos, anotações e referências em um único lugar.',
          'Pesquise direto pela extensão do navegador ou nos seus assistentes do dia a dia.',
          'Receba apenas o trecho exato necessário, com indicação clara da fonte.',
        ],
      },
      {
        category: 'Áudio e Voz',
        title: 'Transforme reuniões e voz em conhecimento vivo',
        summary: 'Capture chamadas, aulas ou reuniões, dite ideias por voz e ouça documentos sem digitar tudo.',
        steps: [
          'Grave áudios direto da aba do navegador ou dite comandos pelo microfone.',
          'Receba a transcrição organizada em parágrafos prontos para consulta.',
          'Ouça documentos em voz alta ou envie decisões extraídas para a sua base.',
        ],
      },
      {
        category: 'Organização',
        title: 'Evite decisões baseadas em documento antigo',
        summary: 'Identifique divergências antes de aprovar mudanças e mantenha controle total sobre cada informação.',
        steps: [
          'Compare novas ideias ou propostas com as regras e notas vigentes.',
          'Receba alertas da Bibliotecária quando dois documentos se contradizem.',
          'Revise o antes e o depois lado a lado e aprove atualizações com um clique.',
        ],
      },
      {
        category: 'Flexibilidade',
        title: 'Da sua máquina ao servidor compartilhado',
        summary: 'Comece localmente para uso próprio e compartilhe a mesma fonte oficial quando precisar colaborar.',
        steps: [
          'Mantenha tudo rodando localmente com privacidade para estudos e projetos pessoais.',
          'Separe espaços por assunto ou projeto para nada se misturar.',
          'Sincronize com sua equipe ou hospede em servidor interno quando o time crescer.',
        ],
      },
    ],
    popout: {
      title: 'Precisa levar a base para toda a sua equipe?',
      subtitle: 'O plano Profissional inclui espaços ilimitados e servidor interno.',
      cta: 'Ver licença Profissional',
    },
  },
  integrations: {
    eyebrow: 'Compatibilidade e Arquitetura',
    titleMain: 'Mesma pergunta. Outra ferramenta.',
    titleMuted: 'A resposta continua lá.',
    subtitle:
      'Conecte a mesma base oficial aos seus editores, navegadores e assistentes de IA mantendo seus documentos em arquivos abertos.',
    clients: [
      { name: 'Claude Desktop & Code', tag: 'MCP' },
      { name: 'Cursor', tag: 'MCP' },
      { name: 'VS Code', tag: 'MCP' },
      { name: 'ChatGPT & Codex', tag: 'MCP' },
      { name: 'Gemini', tag: 'MCP' },
      { name: 'Chrome & Firefox', tag: 'Extensão' },
      { name: 'Chat & Editor TipTap', tag: 'Nativo' },
      { name: 'Sistemas internos', tag: 'API REST' },
    ],
    pillars: [
      {
        badge: 'Arquivos abertos',
        title: 'Seus documentos em Markdown que você controla',
        desc: 'Sem bancos proprietários fechados. Suas regras e notas continuam em arquivos padrão legíveis por humanos, editáveis em qualquer editor e prontos para versionamento em Git.',
      },
      {
        badge: 'Grafo semântico',
        title: 'Grafo de relações entre documentos',
        desc: 'O MetisArch mapeia referências e dependências entre manuais, contratos e especificações para encontrar contexto conectado sem perder o fio da decisão.',
      },
      {
        badge: 'Busca local',
        title: 'Busca híbrida com re-ranking adaptativo',
        desc: 'Combina busca lexical, vetorial e re-ranking local para devolver apenas o trecho exato aplicável à tarefa, com cache local em SQLite.',
      },
    ],
  },
  comparison: {
    titleMain: 'Por que usar o MetisArch',
    titleMuted: 'em vez de improvisar na memória dos chats',
    subtitle: 'Compare uma base local governada com pastas espalhadas ou memórias presas em um único chat de IA.',
    colCriteria: 'Critério',
    colMetis: 'MetisArch',
    colOther: 'Pastas soltas e memória nativa de IAs',
    rows: [
      {
        criteria: 'Posse e formato',
        metis: 'Arquivos Markdown e documentos locais que você controla e versiona',
        other: 'Resumos opacos presos na nuvem de cada fornecedor ou pastas dispersas',
      },
      {
        criteria: 'Uso entre ferramentas',
        metis: 'Mesma base no navegador (extensão), Claude, Cursor, ChatGPT, VS Code e chat próprio',
        other: 'Contexto isolado dentro de um único aplicativo ou janela de chat',
      },
      {
        criteria: 'Precisão na consulta',
        metis: 'Entrega apenas o trecho exato da fonte oficial com citação',
        other: 'Respostas genéricas ou necessidade de abrir documentos inteiros manualmente',
      },
      {
        criteria: 'Governança e conflitos',
        metis: 'Revisão humana lado a lado e alertas da Bibliotecária sobre contradições',
        other: 'Memória automática sem aprovação ou documentos desatualizados sem aviso',
      },
      {
        criteria: 'Segurança de acesso',
        metis: 'Execução local ou servidor interno com tokens com prazo de expiração',
        other: 'Dados enviados para servidores externos sem controle granular de expiração',
      },
      {
        criteria: 'Áudio e voz (Pro)',
        metis: 'Captura com transcrição local, ditado por voz e leitura em voz alta (TTS)',
        other: 'Limitado a texto ou dependente de ferramentas externas desconectadas',
      },
    ],
  },
  pricing: {
    eyebrow: 'Planos',
    title: 'Comece grátis e cresça no seu ritmo',
    subtitle: 'Use gratuitamente na sua máquina ou leve a base para o servidor interno da sua equipe.',
    free: {
      name: 'Básico',
      badge: 'Uso Individual',
      price: 'Grátis',
      period: 'sem limite de tempo',
      desc: 'Para organizar a documentação oficial do seu trabalho diário em uma base local sempre acessível.',
      f1: '1 espaço de trabalho com até 5 projetos vinculados',
      f2: 'Execução local na sua máquina, sem enviar documentos para terceiros',
      f3: 'Consulta no seu navegador, nos seus assistentes de IA e nas suas ferramentas do dia a dia',
      f4: 'Conferência de alterações contra as regras vigentes da base',
      f5: 'Revisão humana em um clique e diagnósticos da Bibliotecária (conflitos e saúde da base)',
      cta: 'Baixar MetisArch grátis',
    },
    pro: {
      name: 'Profissional',
      badge: 'Equipes e Servidor Interno',
      price: 'Completo',
      period: 'licença Profissional',
      desc: 'Para equipes que precisam de espaços ilimitados, sincronização compartilhada e servidor próprio.',
      f1: 'Espaços de trabalho e projetos ilimitados',
      f2: 'Sincronização da base oficial pelo repositório interno da equipe',
      f3: 'Execução em servidor interno na sua própria infraestrutura',
      f4: 'Comparador visual de versões para revisar mudanças com segurança',
      f5: 'Controle de acesso por token com prazo de expiração e registro de consultas',
      f6: 'Captura de áudio com transcrição local, ditado por voz (extensão, chat e editor) e leitura por voz (TTS)',
      cta: 'Adquirir licença Profissional',
    },
  },
  faq: {
    eyebrow: 'Dúvidas Frequentes',
    title: 'Perguntas e respostas',
    items: [
      {
        q: 'Meus documentos e a extensão de navegador são seguros?',
        a: 'Sim. Tudo roda na sua máquina ou no seu servidor interno. Arquivos sensíveis (como .env e chaves privadas) são bloqueados na entrada, credenciais são mascaradas antes de qualquer resposta e a extensão de navegador usa tokens de acesso com prazo de expiração configurável e validação contínua de permissões.',
      },
      {
        q: 'Preciso reescrever minha documentação do zero?',
        a: 'Não. Você aproveita a documentação que a equipe já tem hoje em Markdown e arquivos locais, e registra novas decisões aos poucos conforme a rotina avança.',
      },
      {
        q: 'A Bibliotecária altera meus arquivos sozinha?',
        a: 'Nunca. Ela atua em segundo plano detectando contradições entre documentos, sugerindo novos índices e apontando arquivos sem uso. Qualquer alteração entra na fila de revisão visual lado a lado e só vai para a base após aprovação humana.',
      },
      {
        q: 'Como funcionam a captura de áudio, o ditado por voz e a leitura por voz?',
        a: 'Esses três recursos fazem parte do plano Profissional. A captura de áudio grava e transcreve localmente em parágrafos estruturados, o gravador de ditado por voz fica disponível na extensão, no chat do Metis e no editor TipTap, e a leitura por voz (TTS) funciona com motor local (quando suportado pelo hardware) ou via chave de API externa.',
      },
      {
        q: 'Como funciona o compartilhamento com o restante da equipe?',
        a: 'No plano Profissional, a base aprovada pode ser sincronizada pelo repositório interno da equipe ou hospedada no seu próprio servidor em container, mantendo todos na mesma versão.',
      },
      {
        q: 'O plano Básico expira ou exige cartão de crédito?',
        a: 'Não. O plano Básico é gratuito sem limite de tempo para uso individual, com execução local completa, 1 espaço de trabalho, até 5 projetos vinculados, revisão humana e alertas da Bibliotecária.',
      },
    ],
  },
  footer: {
    topTitle: 'Conhecimento oficial pronto para quem decide',
    topReview: 'Privacidade local • Revisão humana • Controle total',
    ctaBtn: 'Baixar MetisArch grátis',
    quote:
      '“Regras internas só protegem a operação quando chegam no momento da decisão, sem obrigar ninguém a garimpar pastas.”',
    quoteAuthor: 'MetisArch',
    quoteRole: 'Μῆτις — Sabedoria prática e arquitetura',
    story:
      'Na mitologia grega, Mêtis (Μῆτις) representa a sabedoria prática e o conselho estratégico — unida à Arquitetura para manter o conhecimento oficial sempre acessível no dia a dia.',
    rights: 'Todos os direitos reservados.',
    col1Title: 'Produto',
    col2Title: 'Rotinas',
    col3Title: 'Downloads',
    col4Title: 'MetisArch',
    links: {
      pillars: 'Benefícios principais',
      showcase: 'Como funciona',
      integrations: 'Compatibilidade',
      pricing: 'Planos',
      workflows: 'Caminhos práticos',
      faq: 'Dúvidas frequentes',
      license: 'Licença Profissional',
      releases: 'Histórico de versões',
      llms: 'llms.txt',
      switchLang: 'Switch to English',
    },
  },
}
