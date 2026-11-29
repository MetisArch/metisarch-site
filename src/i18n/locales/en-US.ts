export const enUS: typeof import('./pt-BR').ptBR = {
  meta: {
    title: 'MetisArch — Your knowledge base, connected to your daily work',
    description:
      'Organize your team knowledge in a local base, consult the exact excerpt in your daily tools, and rely on human review with guidance from the Librarian.',
    keywords:
      'MetisArch, local knowledge base, internal documentation, MCP protocol, REST API, local privacy, Librarian',
    ogImageAlt: 'MetisArch — Your knowledge base, connected to your daily work',
    locale: 'en_US',
  },
  nav: {
    products: 'Product',
    workflows: 'Routines',
    pricing: 'Pricing',
    faq: 'FAQ',
    releases: 'Releases',
    download: 'Download free',
    langSwitch: 'PT',
    mega: {
      col1Title: 'Base and retrieval',
      col1Items: [
        { title: 'Exact answers', desc: 'Only the exact excerpt from the official source', href: '#pillars' },
        { title: 'One base, many uses', desc: 'Organize once and consult wherever you work', href: '#showcase' },
        { title: 'Isolated scopes', desc: 'Keep policies and manuals separated by project', href: '#pillars' },
      ],
      col2Title: 'Curation and privacy',
      col2Items: [
        { title: 'Rule review', desc: 'Catch conflicts before publishing changes', href: '#showcase' },
        {
          title: 'The Librarian',
          desc: 'Detects conflicts across documents and suggests cleaner organization',
          href: '#showcase',
        },
        { title: 'Real privacy', desc: 'Runs on your machine or your internal server', href: '#ecosystem' },
      ],
      col3Title: 'For teams',
      col3Items: [
        { title: 'Shared base', desc: 'Consistent alignment across every department', href: '#pricing' },
        { title: 'Internal server', desc: 'Deploy directly on your own infrastructure', href: '#pricing' },
        { title: 'Plans', desc: 'Free individual plan or complete team license', href: '#pricing' },
      ],
      featuredBadge: 'Local base',
      featuredTitle: 'Consult the official source from anywhere',
      featuredDesc:
        'Use the same base in your browser, your AI assistants, and your daily tools without duplicating documents.',
    },
  },
  hero: {
    partnerPrefix: 'Local knowledge base',
    partnerBadge: 'Real privacy',
    title: 'Your knowledge base, connected to your daily work.',
    lead: 'Organize your team knowledge once in a local environment and consult the exact excerpt in your browser, your AI assistants, and your daily tools.',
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
        desc: 'Organize your documentation once and consult it from wherever you are working.',
      },
      {
        title: 'Real privacy',
        desc: 'Runs on your machine or your internal server without sending documents to third-party servers.',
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
        title: 'Built for teams',
        desc: 'Share the official source through your internal repository or host it on your own server.',
      },
    ],
  },
  quoteSection: {
    title: 'Stop hunting for answers across scattered folders',
    cta: 'See how it works',
    reviewLabel: 'Free individual plan with no time limit',
    prevAria: 'Previous example',
    nextAria: 'Next example',
    slides: [
      {
        badge: 'Precision',
        metric: 'Exact excerpt',
        metricSub: 'Straight from the official policy',
        quote:
          '“Instead of opening four manuals to confirm a cancellation exception, the exact active paragraph arrives in seconds.”',
        author: 'Support and Operations',
        role: 'Commercial policies and procedures',
        snippetLabel: 'Lookup • Cancellation rule',
        snippetLines: [
          '→ Source: commercial-policy-2026.docx',
          '→ Section 3.2: full refund within 7 days',
          '→ Rest of the manual skipped',
        ],
      },
      {
        badge: 'One base, many uses',
        metric: 'Single source',
        metricSub: 'Organize once, consult anywhere',
        quote:
          '“Product, legal, and engineering work from the exact same rule, avoiding decisions based on outdated documents.”',
        author: 'Product and Engineering',
        role: 'Contracts, scope, and specifications',
        snippetLabel: 'Space • Billing and renewals',
        snippetLines: ['• Standard service agreement', '• Commercial billing policy', '• Internal deadlines and rules'],
      },
      {
        badge: 'The Librarian',
        metric: 'Human review',
        metricSub: 'Human control over every change',
        quote:
          '“The Librarian spots conflicting rules across documents, suggests new topics based on team queries, and waits for human approval before any update.”',
        author: 'Knowledge Governance',
        role: 'Curation and version history',
        snippetLabel: 'Librarian panel',
        snippetLines: [
          '• Conflict: refund deadline differs between contract and manual',
          '• Suggestion: create index for a frequently queried topic',
          '• Diagnosis: 2 files with zero recent consultations',
        ],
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
          'Works in your browser, your AI assistants, and your daily tools.',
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
  ecosystem: {
    titleMain: 'One single base',
    titleMuted: 'for every part of your work',
    reviewLabel: 'Organize once and consult across your daily tools',
    items: [
      {
        category: 'Business rules',
        name: 'Official criteria',
        sub: 'Consult business terms, deadlines, and exceptions without relying on anyone’s memory.',
      },
      {
        category: 'Product',
        name: 'Decision history',
        sub: 'Understand why each rule exists before changing a flow or proposing scope updates.',
      },
      {
        category: 'Development',
        name: 'Rules near code',
        sub: 'Apply technical standards and specifications without digging through old folders or repositories.',
      },
      {
        category: 'Architecture',
        name: 'Recorded choices',
        sub: 'Retrieve technical decisions, system boundaries, and internal agreements without hunting old messages.',
      },
      {
        category: 'Onboarding',
        name: 'Smooth ramp-up',
        sub: 'Keep project context, glossary, and routines ready to consult from day one.',
      },
      {
        category: 'Technical support',
        name: 'Consistent answers',
        sub: 'Check official procedures, deadlines, and exceptions in seconds during support.',
      },
      {
        category: 'AI assistants',
        name: 'Reliable context',
        sub: 'Deliver only the official excerpt from your base so your assistants answer with accuracy.',
      },
      {
        category: 'Personal use',
        name: 'References at hand',
        sub: 'Gather studies, notes, and personal guides to consult from any screen.',
      },
    ],
  },
  workflows: {
    title: 'Practical ways to start today',
    cardCta: 'View details',
    items: [
      {
        category: 'Quick lookup',
        title: 'Find answers without digging through folders',
        summary: 'Locate the official excerpt in your documentation in seconds without opening long files.',
        steps: [
          'Point to the folders where your team official documentation already lives.',
          'Consult the base from your browser, your AI assistants, or your daily tools.',
          'Receive only the exact official excerpt needed for the task at hand.',
        ],
      },
      {
        category: 'Verification',
        title: 'Check changes against active rules',
        summary: 'Compare new proposals, drafts, or deliverables against official guidelines before approval.',
        steps: [
          'Submit a change or deliverable for review against the relevant workspace.',
          'MetisArch checks the content against active deadlines, clauses, and procedures.',
          'Any conflict is highlighted immediately with a reference to the official document.',
        ],
      },
      {
        category: 'The Librarian',
        title: 'Keep the base alive under your control',
        summary:
          'The Librarian finds contradictions across documents, flags forgotten files, and organizes new rules under your approval.',
        steps: [
          'When a rule changes in daily work, the proposal enters the human review queue.',
          'Compare previous and new wording side by side and approve the update with one click.',
          'The Librarian alerts you to document conflicts and unused files without changing anything on its own.',
        ],
      },
      {
        category: 'Teams',
        title: 'Share on your own internal server',
        summary: 'Centralize the official source on your own infrastructure with full privacy and access control.',
        steps: [
          'Separate spaces by department or product so unrelated rules never mix.',
          'Sync approved updates via your internal repository or your own server.',
          'Protect access with a security key and review consultation logs.',
        ],
      },
    ],
    popout: {
      title: 'Need to share the base across your team?',
      subtitle: 'The Professional plan includes unlimited spaces and internal server support.',
      cta: 'View Professional license',
    },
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
      f5: 'Security key access control and consultation history',
      cta: 'Get Professional license',
    },
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions and answers',
    items: [
      {
        q: 'What daily problem does MetisArch solve?',
        a: 'It stops teams from wasting time hunting through scattered folders and prevents decisions based on outdated documents. You receive only the exact excerpt from the official source when you need it.',
      },
      {
        q: 'Is MetisArch only for software engineering teams?',
        a: 'No. It serves software developers as well as product, operations, support, legal, and management teams who rely on up-to-date documentation every day.',
      },
      {
        q: 'Are my documents sent to external servers?',
        a: 'No. MetisArch runs on your own machine or your own internal server. In addition, sensitive files (such as .env and private keys) are blocked on ingestion and credentials are automatically masked before any response.',
      },
      {
        q: 'What does the Librarian actually do?',
        a: 'The Librarian monitors the health of your base in the background: it detects conflicting numbers or deadlines across documents, suggests new indexes from real team queries, flags unused files, and checks whether pending rules conflict with existing documents — without ever modifying files on its own.',
      },
      {
        q: 'Where can I consult the base once it is organized?',
        a: 'You organize your documents once and consult them from your browser, your AI assistants, editors, and internal systems (via the MCP protocol or local REST API) without copying and pasting long texts.',
      },
      {
        q: 'Do I have to rewrite my documentation from scratch?',
        a: 'No. You keep the documentation your team already has today and register new decisions gradually as work evolves.',
      },
      {
        q: 'How do I prevent rules from different departments or projects from mixing?',
        a: 'Each workstream can live in its own isolated space. A query for customer support or a specific product looks only inside the policies and manuals for that scope.',
      },
      {
        q: 'How do we share the base across the rest of the team?',
        a: 'On the Professional plan, your approved base can be synced through your team internal repository or hosted on your own internal server, keeping everyone on the same version.',
      },
      {
        q: 'Does the Basic plan expire?',
        a: 'No. The Basic plan is free with no time limit, including full local execution, up to 5 linked projects, human review, and Librarian alerts.',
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
      ecosystem: 'Teams served',
      pricing: 'Pricing',
      workflows: 'Practical routines',
      faq: 'FAQ',
      license: 'Professional license',
      releases: 'Version history',
      llms: 'llms.txt',
      switchLang: 'Mudar para Português',
    },
  },
}
