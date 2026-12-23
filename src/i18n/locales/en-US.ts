export const enUS: typeof import('./pt-BR').ptBR = {
  meta: {
    title: 'MetisArch — Turn what you write into knowledge that acts',
    description:
      'Instead of piling up forgotten files, MetisArch keeps your base alive: finds the right excerpt when you need it, flags conflicts, and never changes anything without your approval — 100% local and zero lock-in.',
    keywords:
      'MetisArch, active knowledge, local knowledge base, MCP protocol, local RAG, human review, The Librarian, local privacy, Markdown',
    ogImageAlt: 'MetisArch — Turn what you write into knowledge that acts',
    locale: 'en_US',
  },
  nav: {
    products: 'Product',
    security: 'Security',
    pricing: 'Pricing',
    faq: 'FAQ',
    docs: 'Docs',
    releases: 'Releases',
    download: 'Download free',
    langSwitch: 'PT',
    mega: {
      col1Title: 'Active base',
      col1Items: [
        { title: 'Interactive preview', desc: 'See lookup, rule check, and review in action', href: '/#preview' },
        {
          title: 'Where you already work',
          desc: 'Connect your browser, editors, and AI assistants',
          href: '/#integrations',
        },
        {
          title: 'Markdown + Graph',
          desc: 'Open files with fast local hybrid search',
          href: '/#integrations',
        },
      ],
      col2Title: 'Control & security',
      col2Items: [
        { title: 'Conflict alerts', desc: 'Compare new ideas against active decisions', href: '/#showcase' },
        {
          title: 'Active Librarian',
          desc: 'Auditor that flags conflicts and stale documents',
          href: '/#showcase',
        },
        {
          title: 'Local privacy',
          desc: '.env blocking, secret masking, and expiring tokens',
          href: '/#security',
        },
      ],
      col3Title: 'Scale & comparison',
      col3Items: [
        {
          title: 'MetisArch vs. Notes',
          desc: 'Active knowledge vs. passive files',
          href: '/#compare',
        },
        { title: 'Meetings & voice (Pro)', desc: 'Local transcription straight to your review', href: '/#pricing' },
        { title: 'Basic & Pro plans', desc: 'Free local or shared on your own server', href: '/#pricing' },
      ],
      featuredBadge: 'Active knowledge • Local',
      featuredTitle: 'Write once, use anywhere',
      featuredDesc:
        'Organize in Markdown on your computer and let your base act across your browser, chat, or assistants without duplicating docs.',
    },
  },
  hero: {
    badge: 'Active knowledge • 100% local',
    title: 'Turn what you write into knowledge that acts.',
    lead: 'Instead of piling up forgotten files, MetisArch keeps your base alive: finds the right excerpt when you need it, flags conflicts, and never changes anything without your approval.',
    primaryCta: 'Download free',
    secondaryCta: 'View plans',
    trustLine: 'Windows • macOS • Linux • Docker · Free without a card · Your files stay yours',
    previewTabs: {
      mcp: 'Exact lookup',
      audit: 'Rule check',
      curation: 'Human review',
    },
    preview: {
      mcp: {
        windowTitle: 'Direct lookup → MetisArch',
        badge: 'Official source',
        promptLabel: 'Question',
        prompt: 'What is the current limit for automatic instant refunds?',
        statusText: '3 files checked in 0.18s · local cache',
        results: [
          {
            source: 'refund-policy.md',
            section: 'Section 3.2 · Active',
            excerpt: 'Automatic refunds are allowed within 30 calendar days of transaction confirmation.',
            status: 'hit',
          },
          {
            source: 'decision-014-payments.md',
            section: 'Approved decision',
            excerpt: 'After 30 days, the flow requires manual Risk team approval through the internal queue.',
            status: 'hit',
          },
          {
            source: 'legacy-manual-2024.md',
            section: 'Outdated · discarded',
            excerpt: 'Filtered out by relevance and recency before reaching the answer.',
            status: 'miss',
          },
        ],
        footer: 'Answer grounded in 2 official sources · 0 secrets exposed',
      },
      audit: {
        windowTitle: 'Active check · Payments',
        badge: 'Conflict detected',
        diffFile: 'proposed-change.md',
        diffOld: '- Active rule: automatic refund within 30 days',
        diffNew: '+ Proposed change: automatic refund within 60 days',
        alertTitle: 'Conflict with refund-policy.md (Section 3.2)',
        alertBody:
          'The approved rule caps automatic refunds at 30 calendar days. Changing it to 60 days requires a decision review before approval.',
        actionLeft: '← Keep 30 days',
        actionRight: 'Propose base update',
        footer: 'Check executed before delivery · 100% local',
      },
      curation: {
        windowTitle: 'The Librarian · Review queue',
        badge: 'Awaiting approval',
        oldLabel: 'Current version',
        oldTitle: 'installment-policy.md',
        oldVal: 'Default checkout allows up to 6 interest-free installments.',
        newLabel: 'New proposal',
        newTitle: 'Captured from meeting',
        newVal: 'Default checkout allows up to 12 installments for orders above $60.',
        note: 'Librarian diagnosis: 1 rule conflict detected · 2 docs unused for 90 days.',
        btnApprove: 'Approve & update base',
        btnReject: 'Discard',
        footer: 'No change is written without human approval',
      },
    },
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
      dockerSub: 'Docker container for sharing',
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
      getLicenseBtn: 'Learn about Professional license',
    },
  },
  integrations: {
    eyebrow: 'Where you already work',
    titleMain: 'Write once.',
    titleMuted: 'Consult anywhere.',
    subtitle:
      'Your documents stay open on your computer. MetisArch puts the same base to work across your browser, editors, and AI assistants.',
    clients: [
      { name: 'Claude Desktop & Code', tag: 'MCP' },
      { name: 'Cursor', tag: 'MCP' },
      { name: 'VS Code', tag: 'MCP' },
      { name: 'ChatGPT & Codex', tag: 'MCP' },
      { name: 'Gemini', tag: 'MCP' },
      { name: 'Chrome & Firefox', tag: 'Extension' },
      { name: 'Built-in Chat & Editor', tag: 'Native' },
      { name: 'Internal systems', tag: 'REST API' },
    ],
    pillars: [
      {
        badge: 'Zero lock-in',
        title: 'Your files stay yours',
        desc: 'No locked format or closed database. Notes, rules, and decisions remain readable Markdown you can edit anywhere.',
      },
      {
        badge: 'Connected context',
        title: 'Connected knowledge, not isolated notes',
        desc: 'MetisArch understands when one document depends on another, so answers never arrive half-finished.',
      },
      {
        badge: 'Local speed',
        title: 'Fast and local, zero extra cost',
        desc: 'Search runs right on your machine and returns only what matters, without bloating context or paying search APIs.',
      },
    ],
  },
  showcase: {
    eyebrow: 'From static files to action',
    titleMain: 'Three ways to make',
    titleMuted: 'what you write work for you.',
    subtitle: 'From quick questions to updating your base, without leaving your flow or losing control.',
    cta: 'Download free',
    cards: [
      {
        step: '01 · Exact answer',
        title: 'Get only the excerpt that counts today',
        desc: 'Stop opening five documents just to confirm one detail.',
        bullets: [
          'Finds deadlines, rules, and decisions in seconds.',
          'Filters out old drafts and off-topic text before answering.',
          'Shows the exact file and section behind every excerpt.',
        ],
        cta: 'Download free',
        mockupTitle: 'Direct lookup • Checkout & Payments',
        mockupBadge: 'Official source',
        mockupQuery: 'When does the system allow automatic instant refunds?',
        mockupHits: [
          { title: 'refund-policy.md — Section 3.2', tag: 'Active', status: 'hit' },
          { title: 'decision-014-payments.md — Exceptions', tag: 'Approved', status: 'hit' },
          { title: 'old-draft-2024.md — Draft', tag: 'Discarded', status: 'miss' },
        ],
        mockupFooter: 'Delivered with exact official source citation',
      },
      {
        step: '02 · Conflict alert',
        title: 'Spot mismatches before they become mistakes',
        desc: 'Your documentation stops being a dead archive and checks every proposed change.',
        bullets: [
          'Compares new ideas and proposals against what is already decided in your base.',
          'Flags deadline, limit, or criteria drift before it creates rework.',
          'Keeps each project or topic isolated so nothing mixes together.',
        ],
        cta: 'See security',
        mockupTitle: 'Active check • Payments',
        mockupBadge: 'Conflict',
        mockupDiffOld: '− Active rule: automatic refund within 30 days',
        mockupDiffNew: '+ Proposed change: automatic refund within 60 days',
        mockupAlertTitle: 'Conflict with refund-policy.md',
        mockupAlertBody: 'The approved rule caps automatic refunds at 30 calendar days.',
        mockupFix: '✓ Adjust the delivery or submit the new rule for human review',
      },
      {
        step: '03 · Active Librarian',
        title: 'Always-fresh base — without AI editing blindly',
        desc: 'The Librarian is MetisArch auditor: it catches contradictions, stale files, and organizes your reviews.',
        bullets: [
          'Shows before and after side by side before changing any line.',
          'Flags documents that contradict each other or go unused for months.',
          'Brings meeting decisions and transcripts straight to your approval (Pro).',
        ],
        cta: 'View plans',
        mockupTitle: 'The Librarian • Review queue',
        mockupBadge: 'Human review',
        mockupOldLabel: 'Current rule',
        mockupOldVal: 'Up to 6 interest-free installments',
        mockupNewLabel: 'New proposal',
        mockupNewVal: 'Up to 12 installments above $60',
        mockupBtn: '✓ Approve base update',
        mockupFooter: 'Diagnosis: 1 rule conflict and 2 unused docs detected',
      },
    ],
  },
  security: {
    eyebrow: 'Real privacy',
    titleMain: 'Your base, your rules,',
    titleMuted: 'on your computer.',
    subtitle: 'What you write and consult never needs to pass through third-party clouds.',
    items: [
      {
        title: 'Automatic sensitive-file blocking',
        desc: 'Files like .env, private keys, and certificates are blocked before entering the local index.',
      },
      {
        title: 'Credential masking',
        desc: 'Any secret detected in text is masked automatically before reaching an AI assistant.',
      },
      {
        title: 'Configurable expiring tokens',
        desc: 'The browser extension and MCP clients use personal tokens with expiration dates and instant revocation.',
      },
      {
        title: 'Local-first or internal Docker',
        desc: 'Start offline on your computer. When you want to share with others, run it on your own infrastructure.',
      },
    ],
  },
  comparison: {
    eyebrow: 'Comparison',
    titleMain: 'Why MetisArch',
    titleMuted: 'instead of passive notes or chat memory',
    subtitle: 'Taking notes is step one. MetisArch is what makes your notes act with precision and control.',
    colCriteria: 'Criteria',
    colMetis: 'MetisArch',
    colOther: 'Passive note apps & chats',
    rows: [
      {
        criteria: 'Role in your day',
        metis: 'Acts when you have a doubt and checks changes',
        other: 'Sits idle until you remember to open and read it',
      },
      {
        criteria: 'Data ownership',
        metis: 'Local Markdown files, zero lock-in',
        other: 'Proprietary cloud or opaque summaries',
      },
      {
        criteria: 'Where it works',
        metis: 'Same base across browser, editors, and assistants',
        other: 'Locked inside a single app or chat window',
      },
      {
        criteria: 'Precision',
        metis: 'Only the active excerpt with source citation',
        other: 'Noisy search or invented answers',
      },
      {
        criteria: 'Conflicts & review',
        metis: 'Side-by-side approval + Librarian alerts',
        other: 'Old docs pile up with no warning',
      },
      {
        criteria: 'Meetings & voice (Pro)',
        metis: 'Transcription and dictation straight to your review',
        other: 'Scattered notes disconnected from your base',
      },
    ],
  },
  pricing: {
    eyebrow: 'Pricing',
    title: 'Start free. Expand when it makes sense.',
    subtitle:
      'Everything you need for individual use with no expiration. Professional license when you want to scale and share.',
    free: {
      name: 'Basic',
      badge: 'Individual',
      price: 'Free',
      period: 'forever · no card needed',
      desc: 'To turn your notes, rules, and documents into a living base on your computer.',
      f1: '1 workspace with up to 5 linked projects',
      f2: 'Local engine on your machine (zero search API cost)',
      f3: 'Use in your browser, editors, and MCP-compatible assistants',
      f4: 'Check changes against your active rules',
      f5: 'One-click human review and Librarian alerts',
      cta: 'Download MetisArch free',
    },
    pro: {
      name: 'Professional',
      badge: 'Scale & Own Server',
      price: 'Custom / Checkout',
      period: 'license shown on checkout page',
      desc: 'For unlimited projects, shared synchronization, and your own Docker server.',
      f1: 'Unlimited workspaces and projects',
      f2: 'Shared official base synced via a shared repository',
      f3: 'Internal Docker server on your own infrastructure',
      f4: 'Visual version comparison and conflict handling',
      f5: 'Expiring access tokens and consultation log',
      f6: 'Meetings & voice: local transcription, dictation, and voice reading (TTS)',
      cta: 'View license & pricing',
    },
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions and answers',
    items: [
      {
        q: 'Do I need to rewrite my documentation from scratch?',
        a: 'No. You keep the Markdown files and documents you already have today and record new decisions gradually as your flow evolves.',
      },
      {
        q: 'Does the Librarian modify my files on its own?',
        a: 'Never. It works as a background auditor: flagging contradictions, suggesting indexes, and spotting unused files. Every update goes through a side-by-side visual review queue and only lands after your approval.',
      },
      {
        q: 'How is security handled with the extension and AI assistants?',
        a: 'Everything runs on your machine or internal server. Sensitive files (such as .env and private keys) are blocked on ingestion, credentials are masked before any response, and the extension uses expiring personal tokens.',
      },
      {
        q: 'Can I share my base with other people?',
        a: 'Yes. On the Professional plan, you sync the approved base through a shared repository or host it on your own Docker server, keeping everyone on the same version.',
      },
      {
        q: 'How do meeting transcription, dictation, and voice reading work?',
        a: 'These features are part of the Professional plan. Audio capture transcribes meetings locally straight to your review queue, dictation works inside the extension, chat, and editor, and TTS runs locally (when supported) or via your own API key.',
      },
      {
        q: 'Does the Basic plan expire or require a credit card?',
        a: 'No. The Basic plan is free with no time limit for individual use, including full local execution, 1 workspace, up to 5 linked projects, human review, and Librarian alerts.',
      },
    ],
  },
  footer: {
    topTitle: 'Make what you write work for you.',
    topSubtitle: 'No mandatory cloud. No lock-in. Start free in minutes on your computer.',
    ctaPrimary: 'Download MetisArch free',
    ctaSecondary: 'Read documentation',
    story:
      'In Greek mythology, Mêtis (Μῆτις) represents practical wisdom and strategic counsel — united with Architecture to keep official knowledge alive at the moment of decision.',
    rights: 'All rights reserved.',
    col1Title: 'Product',
    col2Title: 'Explore',
    col3Title: 'Downloads',
    col4Title: 'MetisArch',
    links: {
      pillars: 'Integrations',
      showcase: 'How it works',
      security: 'Security',
      pricing: 'Pricing',
      compare: 'Comparison',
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
      'Practical guide to MetisArch: workspaces, AI assistant connections, browser extension, VS Code, voice features, and security.',
    badge: 'Official Documentation',
    title: 'Complete MetisArch Guide',
    lead: 'Learn step by step how to organize your local knowledge base, connect your AI assistants, and consult rules straight from your browser and code editor.',
    sidebarTitle: 'On this page',
    sections: [
      {
        id: 'visao-geral',
        tag: '01 • OVERVIEW',
        navLabel: 'How MetisArch works',
        title: 'One official source for your team and AI',
        paragraphs: [
          'Across most teams, business rules are scattered across old documents, chats, and spreadsheets while projects ship every day. That leads to rework and inaccurate answers whenever someone — or an AI — reads an outdated rule.',
          'MetisArch unifies your Markdown documentation and project context in a fast local environment, returning only the active, exact excerpt from the official source.',
        ],
        cards: [
          {
            title: 'Precise answers',
            body: 'Combines exact keywords, semantic meaning, and links between documents to return only the relevant excerpt with source citation.',
          },
          {
            title: 'Always up to date',
            body: 'When files change, only modified content is updated in the local index so searches stay instantaneous.',
          },
          {
            title: 'Real privacy',
            body: 'Everything runs on your machine or your company internal server, keeping full control over docs and code.',
          },
          {
            title: 'Desktop or Internal Server',
            body: 'Use it daily on your computer (Windows, macOS, and Linux) or deploy a shared server for the whole team.',
          },
        ],
      },
      {
        id: 'workspaces-regras',
        tag: '02 • WORKSPACES & CURATION',
        navLabel: 'Workspaces & human review',
        title: 'Workspaces, Dictionary, and Human Review',
        paragraphs: [
          'In MetisArch, each department or product lives in its own Workspace. That ensures billing, payments, or support rules never mix across searches.',
        ],
        subsections: [
          {
            title: 'How to create and organize a Workspace',
            steps: [
              'Open the Workspaces tab and create a new space with a name and description.',
              'Link local folders or team repositories to index documentation and project files.',
              'Add acronyms and internal terms to the Dictionary so queries using team nicknames find the right documents.',
            ],
          },
          {
            title: 'Approval Queue & The Librarian',
            bullets: [
              'Suggestions and drafts sent from the extension or transcripts never overwrite official documents silently.',
              'Every update goes through a human review queue with side-by-side before/after comparison.',
              'The Librarian detects potential contradictions across rules and flags unused files, always waiting for your approval.',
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
          'MetisArch exposes an open-standard MCP (Model Context Protocol) server on port 3030 so your AI assistant automatically checks active rules before suggesting edits.',
        ],
        cards: [
          {
            title: 'Knowledge lookup',
            body: 'Lets the assistant search business rules, technical docs, and linked attachments before implementing any change.',
          },
          {
            title: 'Impact check',
            body: 'Compares proposed changes against active rules and flags when an edit could violate documented policies or deadlines.',
          },
        ],
        steps: [
          'In MetisArch Desktop, go to MCP → Security, pick a token expiration period, and click Generate token.',
          'On the Home screen, copy the ready-to-use configuration block for your workspace.',
          'Paste it into the MCP settings of your AI tool (Cursor, Claude, Antigravity, or VS Code).',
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
          'Tip: queries answer from the already-indexed local base, keeping responses fast without stalling your editor.',
      },
      {
        id: 'extensao-navegador',
        tag: '04 • BROWSER EXTENSION',
        navLabel: 'Chrome, Brave, Edge & Firefox',
        title: 'Browser Extension: Lookup, Notes, and Audio',
        paragraphs: [
          'With the extension installed on Chrome, Brave, Edge, or Firefox, you can consult official documents without leaving your current page — from the popup or persistent side panel.',
        ],
        subsections: [
          {
            title: '1-step quick pairing',
            steps: [
              'In MetisArch Desktop, open MCP → Security and click "Copy pairing (Extension)".',
              'In the browser extension Settings, paste the code into the Token or Endpoint field.',
              'Connection details auto-fill immediately. Click Save to validate.',
            ],
          },
          {
            title: 'What you can do in the extension',
            bullets: [
              'Search & read: find any rule in the active workspace and read the full formatted document.',
              'Create new notes: write drafts in the built-in editor (with voice dictation on Pro) and save or submit for review.',
              'Listen to docs (Pro): play content aloud with synchronized text highlighting.',
              'Capture tab audio (Pro): record meetings, lectures, or tab videos, review the transcript, and send it to the Desktop approval queue.',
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
          'The VS Code extension brings product rule context directly into your code so you do not have to switch windows to understand past decisions.',
        ],
        cards: [
          {
            title: 'Automatic connection',
            body: 'When opening a repository already linked in Desktop, the extension recognizes it and connects automatically.',
          },
          {
            title: 'Manual or quick connection',
            body: 'From the command palette ("MetisArch: Configure Connection"), you can paste the project URL or Desktop pairing code.',
          },
        ],
        bullets: [
          'Smart hover: hover over marked lines in the editor gutter to read the linked rule.',
          'Quick editor search: search the base from the command palette or by right-clicking selected code.',
          '1-click MCP setup: generate the workspace MCP config with a protected token input prompt.',
        ],
      },
      {
        id: 'voz-e-audio',
        tag: '06 • AUDIO, DICTATION & VOICE (PRO)',
        navLabel: 'Audio, dictation & voice',
        title: 'Local transcription, dictation, and voice reading',
        paragraphs: [
          'On the Professional plan, MetisArch includes complete voice and audio capabilities in both the Desktop app and the browser extension.',
        ],
        cards: [
          {
            title: 'Local mode',
            body: 'Runs transcription and voice reading locally on your computer when supported by hardware, with zero external dependency.',
          },
          {
            title: 'External provider (BYO key)',
            body: 'Connect your own API key in settings to choose between voice models, comparing estimated cost, formats, and speed.',
          },
        ],
        bullets: [
          'Smart silence filter: long pauses are skipped automatically during capture to keep transcripts clean.',
          'Automatic format matching: MetisArch selects the audio format supported by the chosen voice model.',
        ],
      },
      {
        id: 'seguranca-suporte',
        tag: '07 • SECURITY, LICENSE & SUPPORT',
        navLabel: 'Security & support',
        title: 'Data protection, licenses, and support',
        paragraphs: [
          'MetisArch is designed to keep documents, credentials, and code under your control at every step.',
        ],
        subsections: [
          {
            title: 'Privacy & protection',
            bullets: [
              'Sensitive files (such as environment files and private keys) are blocked automatically during indexing.',
              'API keys and tokens are stored using native OS and browser protection and never exposed in URL query strings.',
            ],
          },
          {
            title: 'Professional license & support',
            bullets: [
              'Activate your license in Settings → License by entering your key. You can unlink devices or manage your subscription from the same screen.',
              'Need help? In Settings → General → Support Diagnostics, click "Copy diagnostics" to generate a safe technical summary (no tokens or keys) for support.',
            ],
          },
        ],
      },
    ],
  },
}
