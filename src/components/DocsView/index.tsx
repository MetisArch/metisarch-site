import React, { useEffect, useMemo, useState } from 'react'
import Head from 'next/head'
import { useTranslation } from 'react-i18next'
import { AppLanguage } from '@/i18n/constants'
import { SITE_CONFIG, getAbsoluteUrl, getAssetUrl } from '@/config/site'
import { trackEvent } from '@/utils/analytics'
import { Header } from '@/components/Header'
import { DownloadDropdown } from '@/components/DownloadDropdown'
import { PillButton } from '@/components/PillButton'
import {
  BulletList,
  CalloutBox,
  CodeBlockHeader,
  CodeBlockLabel,
  CodeBlockWrap,
  CodeSnippet,
  CopyCodeBtn,
  DetailCardsGrid,
  DetailMiniBody,
  DetailMiniCard,
  DetailMiniTitle,
  DocsAmbientLayer,
  DocsBadge,
  DocsContent,
  DocsFooterActions,
  DocsFooterCard,
  DocsFooterSub,
  DocsFooterText,
  DocsFooterTitle,
  DocsGrid,
  DocsGridMesh,
  DocsHero,
  DocsLead,
  DocsPageRoot,
  DocsRadialGlow,
  DocsSection,
  DocsSidebar,
  DocsShell,
  DocsTitle,
  QuickLinkChip,
  QuickLinksRow,
  SectionHeading,
  SectionParagraph,
  SectionTag,
  SidebarHeading,
  SidebarLink,
  StepList,
  SubsectionTitle,
} from './styles'

interface DocsCardItem {
  title: string
  body: string
}

interface DocsSubsection {
  title: string
  paragraphs?: string[]
  steps?: string[]
  bullets?: string[]
  code?: string
}

interface DocsSectionData {
  id: string
  tag: string
  navLabel: string
  title: string
  paragraphs: string[]
  cards?: DocsCardItem[]
  steps?: string[]
  bullets?: string[]
  subsections?: DocsSubsection[]
  code?: string
  callout?: string
}

interface DocsCodeBlockProps {
  code: string
  copyLabel: string
  copiedLabel: string
}

const DocsCodeBlock: React.FC<DocsCodeBlockProps> = ({ code, copyLabel, copiedLabel }) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      trackEvent('docs_code_copy')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <CodeBlockWrap>
      <CodeBlockHeader>
        <CodeBlockLabel>JSON</CodeBlockLabel>
        <CopyCodeBtn type="button" $copied={copied} onClick={() => void handleCopy()}>
          {copied ? copiedLabel : copyLabel}
        </CopyCodeBtn>
      </CodeBlockHeader>
      <CodeSnippet>{code}</CodeSnippet>
    </CodeBlockWrap>
  )
}

export const DocsView: React.FC = () => {
  const { t, i18n } = useTranslation()
  const isPt = i18n.language !== AppLanguage.EnUS

  const rawSections = t('docs.sections', { returnObjects: true })
  const sections = Array.isArray(rawSections) ? (rawSections as DocsSectionData[]) : []
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? '')

  useEffect(() => {
    if (sections.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible?.target?.id) {
          setActiveId(visible.target.id)
        }
      },
      { rootMargin: '-18% 0px -68% 0px', threshold: 0.05 }
    )

    sections.forEach((section) => {
      const el = document.getElementById(section.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [sections])

  const copyLabel = isPt ? 'Copiar' : 'Copy'
  const copiedLabel = isPt ? 'Copiado!' : 'Copied!'
  const homeUrl = getAbsoluteUrl('/')
  const docsUrl = getAbsoluteUrl('/docs/')
  const ogImageUrl = getAssetUrl(SITE_CONFIG.ogImagePath)

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'TechArticle',
          headline: t('docs.title'),
          description: t('docs.metaDesc'),
          url: docsUrl,
          inLanguage: isPt ? 'pt-BR' : 'en-US',
          author: {
            '@type': 'Organization',
            name: SITE_CONFIG.name,
            url: homeUrl,
          },
          publisher: {
            '@type': 'Organization',
            name: SITE_CONFIG.name,
            logo: {
              '@type': 'ImageObject',
              url: ogImageUrl,
            },
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: SITE_CONFIG.name,
              item: homeUrl,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: t('nav.docs'),
              item: docsUrl,
            },
          ],
        },
      ],
    }),
    [t, isPt, homeUrl, docsUrl, ogImageUrl]
  )

  return (
    <DocsPageRoot>
      <Head>
        <title>{t('docs.metaTitle')}</title>
        <meta name="description" content={t('docs.metaDesc')} />
        <meta name="keywords" content={t('meta.keywords')} />
        <meta name="author" content={SITE_CONFIG.name} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <link rel="canonical" href={docsUrl} />

        <meta property="og:type" content="article" />
        <meta property="og:site_name" content={SITE_CONFIG.name} />
        <meta property="og:url" content={docsUrl} />
        <meta property="og:title" content={t('docs.metaTitle')} />
        <meta property="og:description" content={t('docs.metaDesc')} />
        <meta property="og:image" content={ogImageUrl} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="512" />
        <meta property="og:image:height" content="512" />
        <meta property="og:image:alt" content={t('docs.metaTitle')} />
        <meta property="og:locale" content={t('meta.locale')} />
        <meta property="og:locale:alternate" content={isPt ? 'en_US' : 'pt_BR'} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t('docs.metaTitle')} />
        <meta name="twitter:description" content={t('docs.metaDesc')} />
        <meta name="twitter:image" content={ogImageUrl} />
        <meta name="twitter:image:alt" content={t('docs.metaTitle')} />

        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>

      <Header />

      <DocsAmbientLayer aria-hidden="true">
        <DocsGridMesh />
        <DocsRadialGlow />
      </DocsAmbientLayer>

      <DocsShell>
        <DocsHero>
          <DocsBadge>{t('docs.badge')}</DocsBadge>
          <DocsTitle>{t('docs.title')}</DocsTitle>
          <DocsLead>{t('docs.lead')}</DocsLead>

          <QuickLinksRow>
            <QuickLinkChip href="#conectar-ide-mcp">
              {isPt ? 'Conectar assistentes (MCP) →' : 'Connect assistants (MCP) →'}
            </QuickLinkChip>
            <QuickLinkChip href="#extensao-navegador">
              {isPt ? 'Extensão de navegador →' : 'Browser extension →'}
            </QuickLinkChip>
            <QuickLinkChip href="#seguranca-suporte">
              {isPt ? 'Segurança e suporte →' : 'Security & support →'}
            </QuickLinkChip>
          </QuickLinksRow>
        </DocsHero>

        <DocsGrid>
          <DocsSidebar aria-label={t('docs.sidebarTitle')}>
            <SidebarHeading>{t('docs.sidebarTitle')}</SidebarHeading>
            {sections.map((section) => (
              <SidebarLink
                key={section.id}
                href={`#${section.id}`}
                $active={activeId === section.id}
                onClick={() => setActiveId(section.id)}
              >
                {section.navLabel}
              </SidebarLink>
            ))}
          </DocsSidebar>

          <DocsContent>
            {sections.map((section) => (
              <DocsSection key={section.id} id={section.id}>
                <SectionTag>{section.tag}</SectionTag>
                <SectionHeading>{section.title}</SectionHeading>
                {section.paragraphs.map((paragraph) => (
                  <SectionParagraph key={paragraph}>{paragraph}</SectionParagraph>
                ))}
                {section.cards && (
                  <DetailCardsGrid>
                    {section.cards.map((card) => (
                      <DetailMiniCard key={card.title}>
                        <DetailMiniTitle>{card.title}</DetailMiniTitle>
                        <DetailMiniBody>{card.body}</DetailMiniBody>
                      </DetailMiniCard>
                    ))}
                  </DetailCardsGrid>
                )}
                {section.steps && (
                  <StepList>
                    {section.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </StepList>
                )}
                {section.bullets && (
                  <BulletList>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </BulletList>
                )}
                {section.subsections?.map((sub) => (
                  <div key={sub.title}>
                    <SubsectionTitle>{sub.title}</SubsectionTitle>
                    {sub.paragraphs?.map((p) => <SectionParagraph key={p}>{p}</SectionParagraph>)}
                    {sub.steps && (
                      <StepList>
                        {sub.steps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </StepList>
                    )}
                    {sub.bullets && (
                      <BulletList>
                        {sub.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </BulletList>
                    )}
                    {sub.code && <DocsCodeBlock code={sub.code} copyLabel={copyLabel} copiedLabel={copiedLabel} />}
                  </div>
                ))}
                {section.code && <DocsCodeBlock code={section.code} copyLabel={copyLabel} copiedLabel={copiedLabel} />}
                {section.callout && <CalloutBox>{section.callout}</CalloutBox>}
              </DocsSection>
            ))}

            <DocsFooterCard>
              <DocsFooterText>
                <DocsFooterTitle>
                  {isPt ? 'Pronto para testar na sua máquina?' : 'Ready to try it on your machine?'}
                </DocsFooterTitle>
                <DocsFooterSub>
                  {isPt
                    ? 'Comece grátis em minutos, sem cartão e mantendo todos os seus arquivos com você.'
                    : 'Start free in minutes, no credit card needed, keeping every file on your computer.'}
                </DocsFooterSub>
              </DocsFooterText>
              <DocsFooterActions>
                <DownloadDropdown label={t('hero.primaryCta')} align="right" />
                <PillButton href="/" variant="secondary">
                  {isPt ? 'Voltar ao início' : 'Back to home'}
                </PillButton>
              </DocsFooterActions>
            </DocsFooterCard>
          </DocsContent>
        </DocsGrid>
      </DocsShell>
    </DocsPageRoot>
  )
}
