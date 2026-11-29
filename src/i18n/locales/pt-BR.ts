export const ptBR = {
  meta: {
    title: 'MetisArch — Sua base de conhecimento, conectada ao seu dia a dia',
    description:
      'Organize o conhecimento da sua equipe em uma base local, consulte o trecho exato nas suas ferramentas do dia a dia e conte com revisão humana e apoio da Bibliotecária.',
    keywords:
      'MetisArch, base de conhecimento local, documentação interna, regras internas, protocolo MCP, API REST, privacidade local, Bibliotecária',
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
        { title: 'Uma base, vários usos', desc: 'Organize uma vez e consulte de onde trabalhar', href: '#showcase' },
        { title: 'Escopo por frente', desc: 'Políticas e manuais separados por projeto', href: '#pillars' },
      ],
      col2Title: 'Curadoria e privacidade',
      col2Items: [
        { title: 'Conferência de regras', desc: 'Identifique conflitos antes de publicar mudanças', href: '#showcase' },
        {
          title: 'Bibliotecária',
          desc: 'Detecta conflitos entre documentos e sugere melhorias de organização',
          href: '#showcase',
        },
        { title: 'Privacidade real', desc: 'Execução na sua máquina ou no seu servidor interno', href: '#ecosystem' },
      ],
      col3Title: 'Para equipes',
      col3Items: [
        { title: 'Base compartilhada', desc: 'Alinhamento contínuo entre equipes e projetos', href: '#pricing' },
        { title: 'Servidor interno', desc: 'Implantação na sua própria infraestrutura', href: '#pricing' },
        { title: 'Planos', desc: 'Plano individual gratuito ou licença para equipes', href: '#pricing' },
      ],
      featuredBadge: 'Base local',
      featuredTitle: 'Consulte a fonte oficial de qualquer lugar',
      featuredDesc:
        'Use a mesma base no seu navegador, nos seus assistentes de IA e nas suas ferramentas do dia a dia sem duplicar documentos.',
    },
  },
  hero: {
    partnerPrefix: 'Base de conhecimento local',
    partnerBadge: 'Privacidade real',
    title: 'Sua base de conhecimento, conectada ao seu dia a dia.',
    lead: 'Organize o conhecimento da sua equipe uma única vez em um ambiente local e consulte o trecho exato no seu navegador, nos seus assistentes de IA e nas suas ferramentas do dia a dia.',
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
        desc: 'Você organiza a documentação uma única vez e consulta de onde estiver trabalhando.',
      },
      {
        title: 'Privacidade real',
        desc: 'Roda na sua máquina ou no seu servidor interno, sem enviar documentos para servidores de terceiros.',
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
        title: 'Pronto para equipes',
        desc: 'Compartilhe a fonte oficial pelo repositório interno ou rode a base no seu próprio servidor.',
      },
    ],
  },
  quoteSection: {
    title: 'Pare de caçar informação em pastas espalhadas',
    cta: 'Ver como funciona',
    reviewLabel: 'Plano individual gratuito sem limite de tempo',
    prevAria: 'Exemplo anterior',
    nextAria: 'Próximo exemplo',
    slides: [
      {
        badge: 'Precisão',
        metric: 'Trecho exato',
        metricSub: 'Direto da fonte oficial',
        quote:
          '“Em vez de abrir quatro manuais para confirmar uma exceção de cancelamento, a resposta chega com o parágrafo vigente em segundos.”',
        author: 'Atendimento e Operações',
        role: 'Políticas comerciais e procedimentos',
        snippetLabel: 'Consulta • Regra de cancelamento',
        snippetLines: [
          '→ Fonte: politica-comercial-2026.docx',
          '→ Seção 3.2: estorno integral em até 7 dias',
          '→ Restante do documento ignorado',
        ],
      },
      {
        badge: 'Uma base, vários usos',
        metric: 'Fonte única',
        metricSub: 'Organize uma vez, consulte de qualquer lugar',
        quote:
          '“Produto, jurídico e engenharia passam a trabalhar sobre a mesma regra, sem decisões baseadas em documento antigo.”',
        author: 'Produto e Engenharia',
        role: 'Contratos, escopo e especificações',
        snippetLabel: 'Espaço • Cobrança e faturamento',
        snippetLines: [
          '• Contrato padrão de prestação de serviços',
          '• Política comercial de faturamento',
          '• Regras internas de cobrança e prazos',
        ],
      },
      {
        badge: 'Bibliotecária',
        metric: 'Revisão humana',
        metricSub: 'Controle humano em cada mudança',
        quote:
          '“A Bibliotecária detecta regras contraditórias entre documentos, sugere novos temas conforme as buscas do time e aguarda aprovação humana antes de qualquer mudança.”',
        author: 'Gestão do Conhecimento',
        role: 'Curadoria e histórico de versões',
        snippetLabel: 'Painel da Bibliotecária',
        snippetLines: [
          '• Conflito: prazo de estorno diverge entre contrato e manual',
          '• Sugestão: criar índice para tema buscado pela equipe',
          '• Diagnóstico: 2 arquivos sem nenhuma consulta recente',
        ],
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
          'Funciona no seu navegador, nos seus assistentes de IA e nas suas ferramentas do dia a dia.',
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
  ecosystem: {
    titleMain: 'Uma única base',
    titleMuted: 'para cada frente do seu trabalho',
    reviewLabel: 'Organize uma vez e consulte nas suas ferramentas do dia a dia',
    items: [
      {
        category: 'Regras de negócio',
        name: 'Critérios oficiais',
        sub: 'Consulte condições, prazos e exceções do negócio sem depender da memória de ninguém.',
      },
      {
        category: 'Produto',
        name: 'Histórico de decisões',
        sub: 'Entenda o motivo de cada regra antes de mudar um fluxo ou propor alterações de escopo.',
      },
      {
        category: 'Desenvolvimento',
        name: 'Regras perto do código',
        sub: 'Aplique especificações e padrões técnicos sem procurar em pastas ou repositórios antigos.',
      },
      {
        category: 'Arquitetura',
        name: 'Escolhas registradas',
        sub: 'Recupere decisões técnicas, limites do sistema e acordos internos sem caçar mensagens antigas.',
      },
      {
        category: 'Onboarding',
        name: 'Entrada sem atrito',
        sub: 'Deixe o contexto do projeto, glossário e rotinas prontos para consulta desde o primeiro dia.',
      },
      {
        category: 'Suporte técnico',
        name: 'Respostas consistentes',
        sub: 'Consulte procedimentos, prazos e exceções oficiais em segundos durante o atendimento.',
      },
      {
        category: 'Assistentes de IA',
        name: 'Contexto confiável',
        sub: 'Entregue apenas o trecho oficial da sua base para seus assistentes responderem com precisão.',
      },
      {
        category: 'Uso pessoal',
        name: 'Referências à mão',
        sub: 'Reúna estudos, anotações e guias próprios para consultar de qualquer tela.',
      },
    ],
  },
  workflows: {
    title: 'Caminhos práticos para começar hoje',
    cardCta: 'Ver detalhes',
    items: [
      {
        category: 'Consulta rápida',
        title: 'Encontrar respostas sem vasculhar pastas',
        summary: 'Localize o trecho oficial da sua documentação em poucos segundos, sem abrir arquivos extensos.',
        steps: [
          'Aponte as pastas onde já vive a documentação oficial da sua equipe.',
          'Consulte a base direto no seu navegador, nos seus assistentes de IA ou nas ferramentas do dia a dia.',
          'Receba apenas o trecho oficial aplicável à tarefa, com indicação exata da fonte.',
        ],
      },
      {
        category: 'Conferência',
        title: 'Validar entregas contra regras vigentes',
        summary: 'Compare novas propostas, textos ou alterações com as diretrizes oficiais antes de aprovar.',
        steps: [
          'Submeta uma mudança ou entrega para conferência contra o espaço correspondente.',
          'O MetisArch cruza o conteúdo com prazos, cláusulas e procedimentos em vigor.',
          'Qualquer conflito é sinalizado na hora com a referência do documento oficial.',
        ],
      },
      {
        category: 'Bibliotecária',
        title: 'Manter a base viva sob seu controle',
        summary:
          'A Bibliotecária encontra contradições entre documentos, aponta arquivos esquecidos e organiza novas regras sob sua aprovação.',
        steps: [
          'Quando uma regra muda na rotina, a proposta entra na fila de revisão humana.',
          'Você compara o texto anterior e o novo lado a lado e aprova a atualização com um clique.',
          'A Bibliotecária alerta sobre conflitos entre documentos e arquivos sem uso sem alterar nada por conta própria.',
        ],
      },
      {
        category: 'Equipes',
        title: 'Compartilhar no seu servidor interno',
        summary: 'Centralize a fonte oficial na sua própria infraestrutura com privacidade e controle de acesso.',
        steps: [
          'Separe espaços por área ou produto para que nenhuma regra se misture.',
          'Sincronize atualizações aprovadas no repositório interno ou no seu servidor próprio.',
          'Proteja o acesso com chave de segurança e acompanhe o registro de consultas.',
        ],
      },
    ],
    popout: {
      title: 'Precisa levar a base para toda a sua equipe?',
      subtitle: 'O plano Profissional inclui espaços ilimitados e servidor interno.',
      cta: 'Ver licença Profissional',
    },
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
      f5: 'Controle de acesso por chave de segurança e registro de consultas',
      cta: 'Adquirir licença Profissional',
    },
  },
  faq: {
    eyebrow: 'Dúvidas Frequentes',
    title: 'Perguntas e respostas',
    items: [
      {
        q: 'Que problema o MetisArch resolve no dia a dia?',
        a: 'Ele elimina a perda de tempo procurando regras em pastas espalhadas e evita decisões tomadas com base em documentos antigos. Você recebe apenas o trecho exato da fonte oficial no momento em que precisa.',
      },
      {
        q: 'O MetisArch serve apenas para equipes de software?',
        a: 'Não. Ele atende tanto quem desenvolve software quanto equipes de produto, operações, atendimento, jurídico e gestão que dependem de documentação atualizada no dia a dia.',
      },
      {
        q: 'Meus documentos são enviados para servidores externos?',
        a: 'Não. O MetisArch roda na sua própria máquina ou no seu servidor interno. Além disso, arquivos sensíveis (como .env e chaves privadas) são bloqueados na entrada e credenciais são mascaradas automaticamente antes de qualquer resposta.',
      },
      {
        q: 'O que a Bibliotecária faz exatamente?',
        a: 'A Bibliotecária acompanha a saúde da base em segundo plano: detecta números ou prazos contraditórios entre documentos, sugere novos índices conforme as buscas da equipe, aponta arquivos sem uso e avalia se novas regras na fila de revisão conflitam com documentos existentes — sem nunca alterar arquivos por conta própria.',
      },
      {
        q: 'Onde consigo consultar a base depois de organizar?',
        a: 'Você organiza os documentos uma única vez e consulta no seu navegador, nos seus assistentes de IA, editores e sistemas internos (via protocolo MCP ou API REST local), sem precisar copiar e colar textos longos.',
      },
      {
        q: 'Preciso reescrever minha documentação do zero?',
        a: 'Não. Você aproveita a documentação que a equipe já tem hoje e registra novas decisões aos poucos, conforme a rotina avança.',
      },
      {
        q: 'Como evitar que regras de áreas ou projetos diferentes se misturem?',
        a: 'Cada frente de trabalho pode ficar em seu próprio espaço isolado. Assim, uma consulta sobre atendimento ou um produto específico busca apenas nas políticas e manuais daquele escopo.',
      },
      {
        q: 'Como funciona o compartilhamento com o restante da equipe?',
        a: 'No plano Profissional, a base aprovada pode ser sincronizada pelo repositório interno da equipe ou hospedada no seu servidor interno, mantendo todos na mesma versão.',
      },
      {
        q: 'O plano Básico tem prazo de expiração?',
        a: 'Não. O plano Básico é gratuito sem limite de tempo, com execução local completa, até 5 projetos vinculados, revisão humana e alertas da Bibliotecária.',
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
      ecosystem: 'Áreas atendidas',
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
