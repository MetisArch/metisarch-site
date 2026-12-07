export const enUS: typeof import('./pt-BR').ptBR = {
  meta: {
    title: 'MetisArch — Your knowledge base, connected to your daily work',
    description:
      'Organize your team knowledge in a local base, retrieve the exact excerpt via browser extension, chat, or AI assistants with human review and real privacy.',
    keywords:
      'MetisArch, local knowledge base, browser extension, local transcription, voice dictation, voice reading, TTS, MCP protocol, REST API, local privacy, Librarian',
    ogImageAlt: 'MetisArch — Your knowledge base, connected to your daily work',
    locale: 'en_US',
  },
  nav: {
    products: 'Product',
    workflows: 'Routines',
    pricing: 'Pricing',
    faq: 'FAQ',
    docs: 'Docs',
    releases: 'Releases',
    download: 'Download free',
    langSwitch: 'PT',
    mega: {
      col1Title: 'Base and retrieval',
      col1Items: [
        { title: 'Exact answers', desc: 'Only the exact excerpt from the official source', href: '/#pillars' },
        {
          title: 'Extension and AI',
          desc: 'Chrome, Firefox, Claude, Cursor, VS Code, and Chat',
          href: '/#integrations',
        },
        {
          title: 'Markdown and Graph',
          desc: 'Open files with semantic relation graph and reranking',
          href: '/#integrations',
        },
      ],
      col2Title: 'Curation and security',
      col2Items: [
        { title: 'Rule review', desc: 'Catch conflicts before changes create rework', href: '/#showcase' },
        {
          title: 'The Librarian',
          desc: 'Detects contradictions and organizes side-by-side reviews',
          href: '/#showcase',
        },
        {
          title: 'MetisArch vs. Chats',
          desc: 'Compare against scattered folders and locked memory',
          href: '/#compare',
        },
      ],
      col3Title: 'Teams and voice',
      col3Items: [
        {
          title: 'Audio, dictation & voice (Pro)',
          desc: 'Local transcription, mic recorder, and TTS reading',
          href: '/#workflows',
        },
        { title: 'Docker server', desc: 'Headless deployment on your own infrastructure', href: '/#workflows' },
        { title: 'Basic & Pro plans', desc: 'Free individual use or Professional team license', href: '/#pricing' },
      ],
      featuredBadge: 'Local base • v0.1.2',
      featuredTitle: 'Same question, any tool',
      featuredDesc:
        'Organize once in Markdown and consult in the browser extension, TipTap editor, chat, or MCP without duplicating docs.',
    },
  },
  hero: {
    partnerPrefix: 'Local knowledge base',
    partnerBadge: 'Real privacy',
    title: 'Your knowledge base, connected to your daily work.',
    lead: 'Organize your team knowledge once in a local environment and retrieve the exact excerpt from your browser extension, built-in chat, editor, or AI assistants — with full privacy and zero rework.',
    orbital: [
      {
        label: 'Official source',
        tag: 'Exact answers',
        text: 'Delivers only the active excerpt from the official source without reading full manuals.',
      },
      {
        label: 'In any tool',
        tag: 'One single base',
        text: 'Consult from your browser, built-in chat, or AI assistants without duplicating docs.',
      },
      {
        label: 'Human review',
        tag: 'Active Librarian',
        text: 'Contradictions across rules are flagged before causing rework, always under your approval.',
      },
      {
        label: 'Local privacy',
        tag: 'Μῆτις • Practical wisdom',
        text: 'Runs on your machine or company server, keeping full ownership over your data.',
      },
    ],
    primaryCta: 'Download free',
    secondaryCta: 'View plans',
    reviewSummary: 'Runs on your machine or your internal server • v0.1.2',
    downloadMenu: {
      versionBadge: 'v{{version}}',
      windows: 'Windows',
      windowsSub: 'Installer (.exe)',
      mac: 'macOS',
      macSub: 'Installer (.dmg)',
      linuxDeb: 'Linux (Debian / Ubuntu)',
      linuxDebSub: '.deb Package',
      linuxAppImage: 'Linux (Universal)',
      linuxAppImageSub: '.AppImage Package',
      docker: 'Internal server',
      dockerSub: 'Container deployment for teams',
    },
    dockerModal: {
      title: 'Run on your internal server',
      subtitle:
        'Deploy the central MetisArch server on your own infrastructure using the setup below (requires an active Professional license):',
      tabCompose: 'compose.yml',
      tabCli: 'Command line',
      copyBtn: 'Copy configuration',
      copiedBtn: 'Copied',
      closeBtn: 'Close',
      licenseHint: 'Internal server mode requires a Professional plan key set in the METIS_LICENSE_KEY variable.',
      getLicenseBtn: 'Get Professional license',
    },
  },
  pillars: {
    items: [
      {
        title: 'Exact precision',
        desc: 'Delivers only the exact excerpt from the official source without forcing anyone to read full documents.',
      },
      {
        title: 'One base, many uses',
        desc: 'Organize your documentation once and consult it via browser extension, Metis chat, visual editor, or AI assistants.',
      },
      {
        title: 'Privacy and security',
        desc: 'Runs on your machine or internal server, with expiring access tokens and automatic masking for sensitive data.',
      },
      {
        title: 'Always up to date',
        desc: 'New rules go through human approval, and the Librarian flags document conflicts and unused files without altering anything on its own.',
      },
      {
        title: 'Separated by scope',
        desc: 'Each department or product keeps its own policies isolated so unrelated rules never mix.',
      },
      {
        title: 'Teams, audio & voice',
        desc: 'Share on your internal server and unlock local transcription, voice dictation, and voice reading on the Professional plan.',
      },
    ],
  },
  showcase: {
    title: 'How MetisArch fits into daily work',
    cta: 'See how it works',
    cards: [
      {
        title: 'Get only the excerpt that matters',
        bullets: [
          'Finds clauses, deadlines, and procedures without reading lengthy manuals.',
          'Shows the exact contract or commercial policy behind every answer.',
          'Works in the browser extension, built-in chat, visual editor, and your AI assistants.',
        ],
        cta: 'See routines',
        mockupTitle: 'Direct lookup • Commercial policy',
        mockupBadge: 'Official source',
        mockupQuery: 'What is the official deadline for penalty-free cancellation?',
        mockupHits: [
          { title: 'Commercial Policy 2026 — Section 3.2', tag: 'Exact excerpt', status: 'hit' },
          { title: 'Standard Contract — Clause 8.1', tag: 'Active clause', status: 'hit' },
          { title: 'Topics unrelated to the question', tag: 'Filtered by relevance', status: 'miss' },
        ],
        mockupFooter: 'Guidance delivered with citation to the official source',
      },
      {
        title: 'Avoid decisions based on old documents',
        bullets: [
          'Checks proposed changes against active contracts, manuals, and internal rules.',
          'Flags deadline, limit, or procedure conflicts before they create rework.',
          'Points to the exact document that needs to be followed or revised.',
        ],
        cta: 'Read FAQ',
        mockupTitle: 'Active check • Official rules',
        mockupBadge: 'Conflict found',
        mockupDiffOld: '− Active rule: refund within 30 days',
        mockupDiffNew: '+ Proposed change: refund within 60 days',
        mockupAlertTitle: 'Conflict with Commercial Policy 2026',
        mockupAlertBody: 'The active policy limits automatic refunds to 30 calendar days.',
        mockupFix: '✓ Adjust the delivery or submit a rule update for human review',
      },
      {
        title: 'Let the Librarian keep everything organized',
        bullets: [
          'New decisions go through side-by-side visual comparison before updating the base.',
          'The Librarian detects conflicts across documents, suggests indexes, and flags unused files.',
          'No edits are made automatically by AI: you have the final say on every update.',
        ],
        cta: 'View Professional plan',
        mockupTitle: 'The Librarian • Review queue',
        mockupBadge: 'Human review',
        mockupOldLabel: 'Previous rule',
        mockupOldVal: 'Up to 6 installments',
        mockupNewLabel: 'New proposal',
        mockupNewVal: 'Up to 12 installments',
        mockupBtn: '✓ Approve base update',
        mockupFooter: 'Librarian diagnosis: 1 deadline conflict and 2 unused files detected',
      },
    ],
  },
  workflows: {
    titleMain: 'How you save hours',
    titleMuted: 'every day with MetisArch',
    subtitle: 'Whether organizing your own projects or aligning an entire team, with less rework and more clarity.',
    items: [
      {
        category: 'Productivity',
        title: 'Official answers right where you work',
        summary: 'Consult your notes, contracts, and playbooks inside your browser or AI assistants in seconds.',
        steps: [
          'Bring together documents, notes, and references in one place.',
          'Search straight from the browser extension or your daily AI assistants.',
          'Get only the exact excerpt you need with a clear source citation.',
        ],
      },
      {
        category: 'Audio & Voice',
        title: 'Turn meetings and voice into living knowledge',
        summary: 'Capture calls, lectures, or meetings, dictate ideas by voice, and listen to docs without typing.',
        steps: [
          'Record audio from your browser tab or dictate commands with your mic.',
          'Get clean, paragraph-structured transcripts ready for quick lookup.',
          'Listen to documents aloud or send extracted decisions to your knowledge base.',
        ],
      },
      {
        category: 'Organization',
        title: 'Avoid decisions based on outdated docs',
        summary: 'Spot contradictions before changes ship and keep full human control over every piece of context.',
        steps: [
          'Compare new ideas or proposals against your active rules and notes.',
          'Receive Librarian alerts whenever two documents contradict each other.',
          'Compare old and new wording side by side and approve updates in one click.',
        ],
      },
      {
        category: 'Flexibility',
        title: 'From your machine to a shared server',
        summary: 'Start locally for personal use and share the exact same official source when you collaborate.',
        steps: [
          'Keep everything running locally with full privacy for personal projects and study.',
          'Separate spaces by topic or project so unrelated context never mixes.',
          'Sync with your team or host on an internal server whenever your group grows.',
        ],
      },
    ],
    popout: {
      title: 'Need to share the base across your team?',
      subtitle: 'The Professional plan includes unlimited spaces and internal server support.',
      cta: 'View Professional license',
    },
  },
  integrations: {
    eyebrow: 'Compatibility & Architecture',
    titleMain: 'Same question. A different AI.',
    titleMuted: 'The answer is still there.',
    subtitle:
      'Connect the same official base to your editors, browsers, and AI assistants while keeping your documents in open files.',
    clients: [
      { name: 'Claude Desktop & Code', tag: 'MCP' },
      { name: 'Cursor', tag: 'MCP' },
      { name: 'VS Code', tag: 'MCP' },
      { name: 'ChatGPT & Codex', tag: 'MCP' },
      { name: 'Gemini', tag: 'MCP' },
      { name: 'Chrome & Firefox', tag: 'Extension' },
      { name: 'Built-in Chat & TipTap', tag: 'Native' },
      { name: 'Internal systems', tag: 'REST API' },
    ],
    pillars: [
      {
        badge: 'Open files',
        title: 'Markdown documents you truly own',
        desc: 'No opaque proprietary lock-in. Your rules and notes stay in human-readable standard files you can edit anywhere and version with Git.',
      },
      {
        badge: 'Semantic graph',
        title: 'Document relationship graph',
        desc: 'MetisArch maps links and dependencies across manuals, contracts, and specs so answers preserve connected context across decisions.',
      },
      {
        badge: 'Local search',
        title: 'Hybrid search with adaptive reranking',
        desc: 'Combines lexical search, embeddings, and local reranking to return only the exact excerpt needed for the task.',
      },
    ],
  },
  comparison: {
    titleMain: 'Why choose MetisArch',
    titleMuted: 'instead of locked-in chat memory',
    subtitle: 'Compare a governed local base against scattered folders or memory trapped inside a single AI chat.',
    colCriteria: 'Criteria',
    colMetis: 'MetisArch',
    colOther: 'Scattered folders & built-in AI memory',
    rows: [
      {
        criteria: 'Ownership & format',
        metis: 'Local Markdown and documents you own, read, and version-control',
        other: 'Opaque summaries locked inside each vendor cloud or scattered folders',
      },
      {
        criteria: 'Cross-tool sharing',
        metis: 'Same base across browser extension, Claude, Cursor, ChatGPT, VS Code, and chat',
        other: 'Context isolated inside a single app or chat thread',
      },
      {
        criteria: 'Answer precision',
        metis: 'Delivers only the exact excerpt from the official source with citation',
        other: 'Generic guesses or manually skimming entire documents',
      },
      {
        criteria: 'Governance & conflicts',
        metis: 'Side-by-side human review and Librarian contradiction alerts',
        other: 'Silent auto-memory overwrites or outdated files with no warning',
      },
      {
        criteria: 'Access security',
        metis: 'Local execution or internal server with configurable expiring tokens',
        other: 'Data sent to third-party servers without granular token expiration',
      },
      {
        criteria: 'Audio & voice (Pro)',
        metis: 'Local audio transcription, voice dictation, and voice reading (TTS)',
        other: 'Text-only or fragmented across disconnected external tools',
      },
    ],
  },
  pricing: {
    eyebrow: 'Pricing',
    title: 'Start free and grow at your own pace',
    subtitle: 'Use it free on your computer or run the base on your team internal server.',
    free: {
      name: 'Basic',
      badge: 'Individual Use',
      price: 'Free',
      period: 'no time limit',
      desc: 'For organizing the official documentation behind your daily work in a local base.',
      f1: '1 workspace with up to 5 linked projects',
      f2: 'Local execution on your machine without sending documents to third parties',
      f3: 'Consult from your browser, your AI assistants, and your daily tools',
      f4: 'Check changes against active rules documented in your base',
      f5: 'One-click human review and Librarian diagnostics (conflicts and base health)',
      cta: 'Download MetisArch free',
    },
    pro: {
      name: 'Professional',
      badge: 'Teams and Internal Server',
      price: 'Complete',
      period: 'Professional license',
      desc: 'For teams needing unlimited spaces, shared synchronization, and internal server hosting.',
      f1: 'Unlimited workspaces and projects',
      f2: 'Shared official base synchronized through your internal repository',
      f3: 'Internal server deployment on your own infrastructure',
      f4: 'Visual version comparison to review updates safely',
      f5: 'Expiring access token control and consultation history',
      f6: 'Audio capture with local transcription, voice dictation (extension, chat, and editor), and voice reading (TTS)',
      cta: 'Get Professional license',
    },
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions and answers',
    items: [
      {
        q: 'Are my documents and the browser extension secure?',
        a: 'Yes. Everything runs on your machine or your own internal server. Sensitive files (such as .env and private keys) are blocked on ingestion, credentials are masked before any response, and the browser extension uses personal access tokens with configurable expiration dates and two-way permission checks.',
      },
      {
        q: 'Do I have to rewrite my documentation from scratch?',
        a: 'No. You keep the Markdown and local documentation your team already has today and register new decisions gradually as work evolves.',
      },
      {
        q: 'Does the Librarian modify my files on its own?',
        a: 'Never. It works in the background to detect contradictions across documents, suggest new indexes, and flag unused files. Any update enters a side-by-side visual review queue and only lands after human approval.',
      },
      {
        q: 'How do audio capture, voice dictation, and voice reading work?',
        a: 'These three features are part of the Professional plan. Audio capture records and transcribes locally into structured paragraphs, the voice dictation recorder is available in the extension, Metis chat, and TipTap editor, and voice reading (TTS) runs locally (when supported by hardware) or via an external API key.',
      },
      {
        q: 'How do we share the base across the rest of the team?',
        a: 'On the Professional plan, your approved base can be synced through your team internal repository or hosted on your own containerized internal server, keeping everyone on the same version.',
      },
      {
        q: 'Does the Basic plan expire or require a credit card?',
        a: 'No. The Basic plan is free with no time limit for individual use, including full local execution, 1 workspace, up to 5 linked projects, human review, and Librarian alerts.',
      },
    ],
  },
  footer: {
    topTitle: 'Official knowledge ready for every decision',
    topReview: 'Local privacy • Human review • Full control',
    ctaBtn: 'Download MetisArch free',
    quote:
      '“Internal rules only protect your operation when they arrive at the moment of decision, without forcing anyone to dig through folders.”',
    quoteAuthor: 'MetisArch',
    quoteRole: 'Μῆτις — Practical wisdom and architecture',
    story:
      'In Greek mythology, Mêtis (Μῆτις) represents practical wisdom and strategic counsel — united with Architecture to keep official knowledge accessible in daily work.',
    rights: 'All rights reserved.',
    col1Title: 'Product',
    col2Title: 'Routines',
    col3Title: 'Downloads',
    col4Title: 'MetisArch',
    links: {
      pillars: 'Core benefits',
      showcase: 'How it works',
      integrations: 'Compatibility',
      pricing: 'Pricing',
      workflows: 'Practical routines',
      faq: 'FAQ',
      license: 'Professional license',
      releases: 'Version history',
      llms: 'llms.txt',
      switchLang: 'Mudar para Português',
    },
  },
  docs: {
    metaTitle: 'Documentation — MetisArch',
    metaDesc:
      'Practical guide to MetisArch: workspaces, AI assistant integration via MCP, browser extension, VS Code extension, voice features, and security.',
    badge: 'Official Documentation',
    title: 'Complete MetisArch Guide',
    lead: 'Step-by-step instructions to organize your local knowledge base, connect AI assistants, and access rules directly from your browser and code editor.',
    sidebarTitle: 'On this page',
    sections: [
      {
        id: 'visao-geral',
        tag: '01 • OVERVIEW',
        navLabel: 'How MetisArch works',
        title: 'One official source for your team and AI',
        paragraphs: [
          'In most teams, business rules end up scattered across old docs, chats, and spreadsheets while projects evolve every day—causing rework and inaccurate answers.',
          'MetisArch unifies your Markdown documentation and project context in a fast local environment, returning only the active excerpt from the official source.',
        ],
        cards: [
          {
            title: 'Precise answers',
            body: 'Combines exact keyword matching, question intent, and relationships between files to deliver only the relevant excerpt with source attribution.',
          },
          {
            title: 'Always up to date',
            body: 'When files change, only modified content is updated in the local index, keeping searches fast.',
          },
          {
            title: 'Real privacy',
            body: 'Runs on your machine or your company server so you retain full control over documents and code.',
          },
          {
            title: 'Desktop or Internal Server',
            body: 'Use the Desktop app daily (Windows, macOS, Linux) or deploy on a shared server for your team.',
          },
        ],
      },
      {
        id: 'workspaces-regras',
        tag: '02 • WORKSPACES & CURATION',
        navLabel: 'Workspaces & human review',
        title: 'Workspaces, Dictionary, and Human Review',
        paragraphs: [
          'Each area or product lives in its own Workspace so policies from billing, payments, or support never mix in search results.',
        ],
        subsections: [
          {
            title: 'Creating and organizing a Workspace',
            steps: [
              'Open Workspaces and create a new space with a name and description.',
              'Link local folders or team repositories to index documentation and project files.',
              'Add internal acronyms and domain terms to the Dictionary so searches recognize team vocabulary.',
            ],
          },
          {
            title: 'Approval Queue & The Librarian',
            bullets: [
              'Drafts sent from the browser extension or voice transcription never overwrite official docs silently.',
              'Every update enters a human review queue with side-by-side comparison.',
              'The Librarian flags potential contradictions across rules and highlights unused files, always waiting for your approval.',
            ],
          },
        ],
      },
      {
        id: 'conectar-ide-mcp',
        tag: '03 • AI ASSISTANTS (MCP)',
        navLabel: 'Connect assistants (MCP)',
        title: 'Connecting Cursor, Claude, VS Code, and other assistants',
        paragraphs: [
          'MetisArch runs a server compatible with the open Model Context Protocol (MCP) on port 3030 by default so your AI assistant checks active rules before suggesting changes.',
        ],
        cards: [
          {
            title: 'Knowledge lookup',
            body: 'Lets your assistant search business rules, technical docs, and linked assets before implementing any change.',
          },
          {
            title: 'Impact check',
            body: 'Compares proposed changes against active rules and warns when an edit conflicts with existing policies.',
          },
        ],
        steps: [
          'In MetisArch Desktop, go to MCP → Security, pick a token expiration option, and generate your Access Token.',
          'Copy the ready-to-use configuration snippet from the Home screen.',
          'Paste it into your AI tool MCP settings (Cursor, Claude, Antigravity, or VS Code).',
        ],
        code: `{
  "servers": {
    "metisarch": {
      "type": "http",
      "url": "http://127.0.0.1:3030/<workspace>?project=<project>",
      "headers": {
        "Authorization": "Bearer \${input:metisarch-token}"
      }
    }
  }
}`,
        callout:
          'Tip: queries run against your already-indexed local base, keeping responses fast without blocking your editor.',
      },
      {
        id: 'extensao-navegador',
        tag: '04 • BROWSER EXTENSION',
        navLabel: 'Chrome, Brave, Edge & Firefox',
        title: 'Browser Extension: Search, Notes & Audio',
        paragraphs: [
          'Available for Chrome, Brave, Edge, and Firefox, the extension lets you search official docs without leaving your current tab—via the quick Popup or persistent Side Panel.',
        ],
        subsections: [
          {
            title: '1-step quick pairing',
            steps: [
              'In MetisArch Desktop, open MCP → Security and click "Copy pairing (Extension)".',
              'Open the browser extension Settings and paste the code into Token or Endpoint.',
              'Connection fields fill automatically. Click Save to verify.',
            ],
          },
          {
            title: 'What you can do in the extension',
            bullets: [
              'Search & read: find any rule in the active workspace and read the full formatted document.',
              'Create notes: draft new rules in the built-in editor (with voice dictation on the Professional plan) and save or submit for review.',
              'Listen to docs (Pro): play documents aloud with synchronized text highlighting.',
              'Capture tab audio (Pro): record meetings, classes, or videos from the active tab, edit the transcript, and send it to the Desktop approval queue.',
            ],
          },
        ],
      },
      {
        id: 'extensao-vscode',
        tag: '05 • VS CODE EXTENSION',
        navLabel: 'VS Code Extension',
        title: 'Business rules right inside your code editor',
        paragraphs: [
          'The VS Code extension brings product rule context directly into your editor so you never have to switch windows to understand past decisions.',
        ],
        cards: [
          {
            title: 'Automatic connection',
            body: 'When opening a repository already linked on Desktop, the extension detects the project and connects automatically.',
          },
          {
            title: 'Manual or quick pairing',
            body: 'Use "MetisArch: Configure Connection" in the Command Palette to enter a project URL or paste a pairing code from Desktop.',
          },
        ],
        bullets: [
          'Smart Hover: hover over marked lines in the editor margin to read the linked business rule.',
          'Quick Search: search your knowledge base from the Command Palette or by right-clicking selected code.',
          '1-click MCP setup: generate workspace MCP configuration with a protected token prompt.',
        ],
      },
      {
        id: 'voz-e-audio',
        tag: '06 • AUDIO, DICTATION & VOICE (PRO)',
        navLabel: 'Audio, dictation & voice',
        title: 'Local transcription, dictation, and voice reading',
        paragraphs: [
          'On the Professional plan, MetisArch includes complete voice and audio capabilities across both Desktop and the browser extension.',
        ],
        cards: [
          {
            title: 'Local Mode',
            body: 'Runs transcription and voice synthesis directly on your computer when supported by hardware, without external services.',
          },
          {
            title: 'External Provider (Your own key)',
            body: 'Connect your own API key in settings to choose among voice models, comparing estimated cost, supported formats, and speed.',
          },
        ],
        bullets: [
          'Smart silence filtering: long pauses are automatically skipped during capture to keep transcripts clean.',
          'Automatic format matching: MetisArch selects the audio format supported by your chosen voice model.',
        ],
      },
      {
        id: 'seguranca-suporte',
        tag: '07 • SECURITY, LICENSE & SUPPORT',
        navLabel: 'Security & support',
        title: 'Data protection, licensing, and support',
        paragraphs: [
          'MetisArch is designed to keep documents, credentials, and source code under your control at every step.',
        ],
        subsections: [
          {
            title: 'Privacy & protection',
            bullets: [
              'Sensitive files (such as environment configs and private keys) are automatically blocked from indexing.',
              'API keys and access tokens are stored using OS and browser protections and are never placed in URLs.',
            ],
          },
          {
            title: 'Professional license & support',
            bullets: [
              'Activate your license under Settings → License with your license key. You can unlink a device or manage your subscription from the same screen.',
              'Need help? Go to Settings → General → Support Diagnostics and click "Copy diagnostics" to generate a safe technical summary (with zero tokens or keys) for support.',
            ],
          },
        ],
      },
    ],
  },
}
