import React, { useMemo, useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import { SiAnthropic, SiFirefoxbrowser, SiGooglechrome, SiGooglegemini } from 'react-icons/si'
import { RiOpenaiFill } from 'react-icons/ri'
import { VscVscode } from 'react-icons/vsc'
import { changeAppLanguage } from '@/i18n'
import { AppLanguage } from '@/i18n/constants'
import { APP_RELEASE_CONFIG } from '@/config/releases'
import { Header } from '@/components/Header'
import { DownloadDropdown } from '@/components/DownloadDropdown'
import { PillButton } from '@/components/PillButton'
import { FeatureAppShot } from '@/components/ProductVisuals'
import { HeroOrbitalTitle } from '@/components/HeroOrbitalTitle'
import {
  AppCardBody,
  AppCardHorizontal,
  BentoHalves,
  BentoThirds,
  BodyText,
  BulletCheck,
  BulletItem,
  BulletList,
  CompatCard,
  CompatGrid,
  CompatLeft,
  CompatLogoWrap,
  CompatName,
  CompatTag,
  CompareCellInner,
  CompareStatusIcon,
  CompareTable,
  CompareTableWrap,
  CompareTd,
  CompareTh,
  Container,
  ContentL,
  ContentM,
  ContentXL,
  FaqAnswer,
  FaqChevron,
  FaqItemCard,
  FaqList,
  FaqTrigger,
  FeatureList,
  FeatureListItem,
  FooterAuthorRow,
  FooterAvatar,
  FooterBentoRow,
  FooterBottom,
  FooterBottomLeft,
  FooterCtaBox,
  FooterDisclaimer,
  FooterMenuBtn,
  FooterMenuCol,
  FooterMenuLink,
  FooterMenus,
  FooterMenuTitle,
  FooterQuoteBox,
  FooterQuoteText,
  FooterTop,
  GradientCardWrap,
  HeadingH2,
  HeadingH5,
  HeroAmbientLayer,
  HeroCenterWrap,
  HeroCtaRow,
  HeroGridMesh,
  HeroRadialGlow,
  HeroSection,
  IconCard,
  IconCardBadge,
  IconCardBody,
  IconCardDesc,
  IconCardTitle,
  Main,
  MutedSpan,
  PageWrapper,
  PartnerBadge,
  PartnerDot,
  PartnerRow,
  PlanBadge,
  PopoutCta,
  PopoutCtaText,
  PopoutSub,
  PopoutTitle,
  PriceAmount,
  PriceLine,
  PricingCard,
  PricingHeader,
  ReviewSummary,
  Section,
  SmallText,
  TemplateCard,
  TemplateCardTop,
  TemplateCategory,
  TemplateGrid,
  TemplateStepLine,
  TemplateStepList,
  TemplateStepNum,
  TemplateSummary,
  TemplateTitle,
  VerticalBento,
  VerticalContent,
  VerticalSection,
} from './styles'

interface PillarItem {
  title: string
  desc: string
}

interface ShowcaseCard {
  title: string
  bullets: string[]
  cta: string
}

interface WorkflowItem {
  category: string
  title: string
  summary: string
  steps: string[]
}

interface IntegrationClient {
  name: string
  tag: string
}

interface IntegrationPillar {
  badge: string
  title: string
  desc: string
}

interface ComparisonRow {
  criteria: string
  metis: string
  other: string
}

const CheckCircle = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ marginTop: '3px', flexShrink: 0, color: '#b692f6' }}
  >
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
)

const PILLAR_ICONS = [
  <svg key="base" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
  </svg>,
  <svg key="rag" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
    <path d="M11 8v6" />
    <path d="M8 11h6" />
  </svg>,
  <svg key="mcp" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 2v6" />
    <path d="M12 16v6" />
    <path d="M4.93 4.93l4.24 4.24" />
    <path d="M14.83 14.83l4.24 4.24" />
    <path d="M2 12h6" />
    <path d="M16 12h6" />
    <circle cx="12" cy="12" r="3" />
  </svg>,
  <svg key="audit" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>,
  <svg key="curation" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z" />
  </svg>,
  <svg key="docker" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="18" cy="18" r="3" />
    <circle cx="6" cy="6" r="3" />
    <path d="M13 6h3a2 2 0 0 1 2 2v7" />
    <line x1="6" x2="6" y1="9" y2="21" />
  </svg>,
]

const SHOWCASE_VARIANTS: ('rag' | 'audit' | 'curation')[] = ['rag', 'audit', 'curation']
const SHOWCASE_LINKS = ['#workflows', '#faq', '#pricing']

const COMPAT_LOGOS = [
  <SiAnthropic key="claude" size={15} title="Claude" />,
  <svg key="cursor" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M11.925 2.132a.75.75 0 0 1 .75 0l8.25 4.764a.75.75 0 0 1 .375.65v9.528a.75.75 0 0 1-.375.65l-8.25 4.764a.75.75 0 0 1-.75 0l-8.25-4.764a.75.75 0 0 1-.375-.65V7.546a.75.75 0 0 1 .375-.65l8.25-4.764Zm.375 2.043L5.55 8.072l6.75 3.897 6.75-3.897-6.75-3.897Zm7.5 5.196-6.75 3.897v7.794l6.75-3.897V9.371Z" />
  </svg>,
  <VscVscode key="vscode" size={15} title="VS Code" />,
  <RiOpenaiFill key="openai" size={15} title="ChatGPT & Codex" />,
  <SiGooglegemini key="gemini" size={15} title="Gemini" />,
  <span key="browsers" style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
    <SiGooglechrome size={12} title="Chrome" />
    <SiFirefoxbrowser size={12} title="Firefox" />
  </span>,
  <img
    key="metis"
    src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/logo.png`}
    alt="MetisArch"
    width={16}
    height={16}
    style={{ borderRadius: '50%' }}
  />,
  <svg
    key="rest"
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" />
    <path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06" />
    <path d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8" />
  </svg>,
]

const INTEGRATION_PILLAR_ICONS = [
  <svg key="md" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="8" x2="16" y1="13" y2="13" />
    <line x1="8" x2="14" y1="17" y2="17" />
  </svg>,
  <svg key="graph" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
    <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
  </svg>,
  <svg key="hybrid" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>,
]

export const HomeView: React.FC = () => {
  const { t, i18n } = useTranslation()
  const isPt = i18n.language !== AppLanguage.EnUS

  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const pillars = t('pillars.items', { returnObjects: true }) as PillarItem[]
  const showcaseCards = t('showcase.cards', { returnObjects: true }) as ShowcaseCard[]
  const workflows = t('workflows.items', { returnObjects: true }) as WorkflowItem[]
  const integrationClients = t('integrations.clients', { returnObjects: true }) as IntegrationClient[]
  const integrationPillars = t('integrations.pillars', { returnObjects: true }) as IntegrationPillar[]
  const comparisonRows = t('comparison.rows', { returnObjects: true }) as ComparisonRow[]
  const faqItems = t('faq.items', { returnObjects: true }) as { q: string; a: string }[]

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          name: 'MetisArch',
          url: 'https://metisarch.com',
          image: 'https://metisarch.com/logo.png',
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Windows, macOS, Linux, Docker',
          description: t('meta.description'),
          offers: [
            {
              '@type': 'Offer',
              name: t('pricing.free.name'),
              price: '0',
              priceCurrency: 'USD',
              description: t('pricing.free.desc'),
            },
            {
              '@type': 'Offer',
              name: t('pricing.pro.name'),
              url: 'https://guilhermehumberto.gumroad.com/l/nzlwhq',
              description: t('pricing.pro.desc'),
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: Array.isArray(faqItems)
            ? faqItems.map((item) => ({
                '@type': 'Question',
                name: item.q,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: item.a,
                },
              }))
            : [],
        },
      ],
    }),
    [t, faqItems]
  )

  return (
    <>
      <Head>
        <title>{t('meta.title')}</title>
        <meta name="description" content={t('meta.description')} />
        <meta name="keywords" content={t('meta.keywords')} />
        <meta name="author" content="MetisArch" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <link rel="canonical" href="https://metisarch.com/" />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="MetisArch" />
        <meta property="og:url" content="https://metisarch.com/" />
        <meta property="og:title" content={t('meta.title')} />
        <meta property="og:description" content={t('meta.description')} />
        <meta property="og:image" content="https://metisarch.com/logo.png" />
        <meta property="og:image:width" content="512" />
        <meta property="og:image:height" content="512" />
        <meta property="og:image:alt" content={t('meta.ogImageAlt')} />
        <meta property="og:locale" content={t('meta.locale')} />
        <meta property="og:locale:alternate" content="en_US" />
        <meta property="og:locale:alternate" content="pt_BR" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t('meta.title')} />
        <meta name="twitter:description" content={t('meta.description')} />
        <meta name="twitter:image" content="https://metisarch.com/logo.png" />
        <meta name="twitter:image:alt" content={t('meta.ogImageAlt')} />

        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>

      <PageWrapper>
        <Header />

        <Main>
          {/* 1. HERO SECTION — Centered with Metis subtle grid mesh background */}
          <HeroSection $bg="base">
            <HeroAmbientLayer aria-hidden="true">
              <HeroGridMesh />
              <HeroRadialGlow />
            </HeroAmbientLayer>

            <Container>
              <HeroCenterWrap>
                <VerticalContent $align="center" $gap={24}>
                  <PartnerRow>
                    <SmallText>{t('hero.partnerPrefix')}</SmallText>
                    <PartnerBadge>
                      <PartnerDot />
                      {t('hero.partnerBadge')}
                    </PartnerBadge>
                  </PartnerRow>

                  <HeroOrbitalTitle />

                  <BodyText style={{ maxWidth: '600px' }}>{t('hero.lead')}</BodyText>

                  <HeroCtaRow>
                    <DownloadDropdown label={t('hero.primaryCta')} align="center" />
                    <PillButton href="#pricing" variant="secondary">
                      {t('hero.secondaryCta')}
                    </PillButton>
                  </HeroCtaRow>

                  <ReviewSummary>
                    <SmallText>{t('hero.reviewSummary')}</SmallText>
                  </ReviewSummary>
                </VerticalContent>
              </HeroCenterWrap>
            </Container>
          </HeroSection>

          {/* 2. 6-CARD ICON PILLARS BENTO GRID (3x2, 6px gap) */}
          <Section $bg="gradient" id="pillars">
            <Container>
              <BentoThirds>
                {Array.isArray(pillars) &&
                  pillars.map((item, idx) => (
                    <IconCard key={item.title}>
                      <IconCardBadge>{PILLAR_ICONS[idx % PILLAR_ICONS.length]}</IconCardBadge>
                      <IconCardBody>
                        <IconCardTitle>{item.title}</IconCardTitle>
                        <IconCardDesc>{item.desc}</IconCardDesc>
                      </IconCardBody>
                    </IconCard>
                  ))}
              </BentoThirds>
            </Container>
          </Section>

          {/* 3. THREE STACKED HORIZONTAL APP SHOWCASE CARDS */}
          <Section $bg="neutral" id="showcase">
            <Container>
              <VerticalSection $alignCenter>
                <ContentL $center>
                  <VerticalContent $align="center" $gap={16}>
                    <HeadingH2>{t('showcase.title')}</HeadingH2>
                  </VerticalContent>
                </ContentL>

                <ContentXL $center>
                  <VerticalBento>
                    {Array.isArray(showcaseCards) &&
                      showcaseCards.map((card, idx) => (
                        <AppCardHorizontal key={card.title}>
                          <AppCardBody>
                            <VerticalContent $align="left" $gap={18}>
                              <HeadingH5>{card.title}</HeadingH5>
                              <BulletList>
                                {card.bullets.map((b) => (
                                  <BulletItem key={b}>
                                    <BulletCheck>✓</BulletCheck>
                                    <span>{b}</span>
                                  </BulletItem>
                                ))}
                              </BulletList>
                            </VerticalContent>

                            <PillButton href={SHOWCASE_LINKS[idx]} variant="secondary">
                              {card.cta}
                            </PillButton>
                          </AppCardBody>

                          <FeatureAppShot variant={SHOWCASE_VARIANTS[idx]} />
                        </AppCardHorizontal>
                      ))}
                  </VerticalBento>
                </ContentXL>
              </VerticalSection>
            </Container>
          </Section>

          {/* 4. COMPATIBLE TOOLS & OPEN ARCHITECTURE (MARKDOWN + GRAPH) */}
          <Section $bg="base" id="integrations">
            <Container>
              <VerticalSection $alignCenter $gap="sm">
                <ContentM $center>
                  <VerticalContent $align="center" $gap={16}>
                    <HeadingH2>
                      {t('integrations.titleMain')}
                      <br />
                      <MutedSpan>{t('integrations.titleMuted')}</MutedSpan>
                    </HeadingH2>
                    <BodyText>{t('integrations.subtitle')}</BodyText>
                  </VerticalContent>
                </ContentM>

                <ContentXL $center>
                  <CompatGrid>
                    {Array.isArray(integrationClients) &&
                      integrationClients.map((client, idx) => (
                        <CompatCard key={client.name}>
                          <CompatLeft>
                            <CompatLogoWrap aria-hidden="true">
                              {COMPAT_LOGOS[idx % COMPAT_LOGOS.length]}
                            </CompatLogoWrap>
                            <CompatName>{client.name}</CompatName>
                          </CompatLeft>
                          <CompatTag>{client.tag}</CompatTag>
                        </CompatCard>
                      ))}
                  </CompatGrid>
                </ContentXL>

                <ContentXL $center>
                  <BentoThirds>
                    {Array.isArray(integrationPillars) &&
                      integrationPillars.map((item, idx) => (
                        <IconCard key={item.title}>
                          <IconCardBody>
                            <IconCardBadge>
                              {INTEGRATION_PILLAR_ICONS[idx % INTEGRATION_PILLAR_ICONS.length]}
                            </IconCardBadge>
                            <IconCardTitle>{item.title}</IconCardTitle>
                            <IconCardDesc>{item.desc}</IconCardDesc>
                          </IconCardBody>
                        </IconCard>
                      ))}
                  </BentoThirds>
                </ContentXL>
              </VerticalSection>
            </Container>
          </Section>

          {/* 5. WORKFLOWS GRADIENT-BORDER CARDS + DARK PILL POPOUT CTA */}
          <Section $bg="neutral" id="workflows">
            <Container>
              <VerticalSection $alignCenter $gap="sm">
                <ContentM $center>
                  <VerticalContent $align="center" $gap={16}>
                    <HeadingH2>
                      {t('workflows.titleMain')} <MutedSpan>{t('workflows.titleMuted')}</MutedSpan>
                    </HeadingH2>
                    <BodyText>{t('workflows.subtitle')}</BodyText>
                  </VerticalContent>
                </ContentM>

                <ContentXL $center>
                  <TemplateGrid>
                    {Array.isArray(workflows) &&
                      workflows.map((wf, idx) => (
                        <GradientCardWrap key={wf.title} $variant={idx}>
                          <TemplateCard>
                            <div>
                              <TemplateCardTop>
                                <TemplateCategory>{wf.category}</TemplateCategory>
                              </TemplateCardTop>
                              <TemplateTitle>{wf.title}</TemplateTitle>
                              <TemplateSummary>{wf.summary}</TemplateSummary>
                            </div>
                            <TemplateStepList>
                              {wf.steps.map((step, stepIdx) => (
                                <TemplateStepLine key={step}>
                                  <TemplateStepNum>{stepIdx + 1}</TemplateStepNum>
                                  <span>{step}</span>
                                </TemplateStepLine>
                              ))}
                            </TemplateStepList>
                          </TemplateCard>
                        </GradientCardWrap>
                      ))}
                  </TemplateGrid>
                </ContentXL>

                <PopoutCta>
                  <PopoutCtaText>
                    <PopoutTitle>{t('workflows.popout.title')}</PopoutTitle>
                    <PopoutSub>{t('workflows.popout.subtitle')}</PopoutSub>
                  </PopoutCtaText>
                  <PillButton href="#pricing" variant="white" size="compact">
                    {t('workflows.popout.cta')}
                  </PillButton>
                </PopoutCta>
              </VerticalSection>
            </Container>
          </Section>

          {/* 6. COMPARISON TABLE */}
          <Section $bg="base" id="compare">
            <Container>
              <VerticalSection $alignCenter $gap="sm">
                <ContentM $center>
                  <VerticalContent $align="center" $gap={16}>
                    <HeadingH2>
                      {t('comparison.titleMain')} <MutedSpan>{t('comparison.titleMuted')}</MutedSpan>
                    </HeadingH2>
                    <BodyText>{t('comparison.subtitle')}</BodyText>
                  </VerticalContent>
                </ContentM>

                <ContentXL $center>
                  <CompareTableWrap>
                    <CompareTable>
                      <thead>
                        <tr>
                          <CompareTh $criteria>{t('comparison.colCriteria')}</CompareTh>
                          <CompareTh $featured>{t('comparison.colMetis')}</CompareTh>
                          <CompareTh>{t('comparison.colOther')}</CompareTh>
                        </tr>
                      </thead>
                      <tbody>
                        {Array.isArray(comparisonRows) &&
                          comparisonRows.map((row) => (
                            <tr key={row.criteria}>
                              <CompareTd $criteria>{row.criteria}</CompareTd>
                              <CompareTd $featured>
                                <CompareCellInner>
                                  <CompareStatusIcon $tone="metis" aria-hidden="true">
                                    ✓
                                  </CompareStatusIcon>
                                  <span>{row.metis}</span>
                                </CompareCellInner>
                              </CompareTd>
                              <CompareTd>
                                <CompareCellInner>
                                  <CompareStatusIcon $tone="other" aria-hidden="true">
                                    —
                                  </CompareStatusIcon>
                                  <span>{row.other}</span>
                                </CompareCellInner>
                              </CompareTd>
                            </tr>
                          ))}
                      </tbody>
                    </CompareTable>
                  </CompareTableWrap>
                </ContentXL>
              </VerticalSection>
            </Container>
          </Section>

          {/* 7. PRICING BENTO & FAQ ACCORDION */}
          <Section $bg="neutral" id="pricing">
            <Container>
              <VerticalSection $alignCenter>
                <ContentM $center>
                  <VerticalContent $align="center" $gap={16}>
                    <HeadingH2>{t('pricing.title')}</HeadingH2>
                    <BodyText>{t('pricing.subtitle')}</BodyText>
                  </VerticalContent>
                </ContentM>

                <ContentL $center>
                  <BentoHalves>
                    {/* Basic Plan */}
                    <PricingCard>
                      <PricingHeader>
                        <HeadingH5>{t('pricing.free.name')}</HeadingH5>
                        <PlanBadge>{t('pricing.free.badge')}</PlanBadge>
                      </PricingHeader>

                      <div>
                        <PriceLine>
                          <PriceAmount>{t('pricing.free.price')}</PriceAmount>
                          <SmallText>{t('pricing.free.period')}</SmallText>
                        </PriceLine>
                        <BodyText style={{ marginTop: '8px', fontSize: '14.5px' }}>{t('pricing.free.desc')}</BodyText>
                      </div>

                      <FeatureList>
                        <FeatureListItem>
                          <CheckCircle />
                          <span>{t('pricing.free.f1')}</span>
                        </FeatureListItem>
                        <FeatureListItem>
                          <CheckCircle />
                          <span>{t('pricing.free.f2')}</span>
                        </FeatureListItem>
                        <FeatureListItem>
                          <CheckCircle />
                          <span>{t('pricing.free.f3')}</span>
                        </FeatureListItem>
                        <FeatureListItem>
                          <CheckCircle />
                          <span>{t('pricing.free.f4')}</span>
                        </FeatureListItem>
                        <FeatureListItem>
                          <CheckCircle />
                          <span>{t('pricing.free.f5')}</span>
                        </FeatureListItem>
                      </FeatureList>

                      <div style={{ marginTop: 'auto' }}>
                        <DownloadDropdown label={t('pricing.free.cta')} fullWidth />
                      </div>
                    </PricingCard>

                    {/* Professional Plan (Signature Gradient Frame) */}
                    <GradientCardWrap $variant={0}>
                      <PricingCard $inner>
                        <PricingHeader>
                          <HeadingH5>{t('pricing.pro.name')}</HeadingH5>
                          <PlanBadge $featured>{t('pricing.pro.badge')}</PlanBadge>
                        </PricingHeader>

                        <div>
                          <PriceLine>
                            <PriceAmount>{t('pricing.pro.price')}</PriceAmount>
                            <SmallText>{t('pricing.pro.period')}</SmallText>
                          </PriceLine>
                          <BodyText style={{ marginTop: '8px', fontSize: '14.5px' }}>{t('pricing.pro.desc')}</BodyText>
                        </div>

                        <FeatureList>
                          <FeatureListItem>
                            <CheckCircle />
                            <span>{t('pricing.pro.f1')}</span>
                          </FeatureListItem>
                          <FeatureListItem>
                            <CheckCircle />
                            <span>{t('pricing.pro.f2')}</span>
                          </FeatureListItem>
                          <FeatureListItem>
                            <CheckCircle />
                            <span>{t('pricing.pro.f3')}</span>
                          </FeatureListItem>
                          <FeatureListItem>
                            <CheckCircle />
                            <span>{t('pricing.pro.f4')}</span>
                          </FeatureListItem>
                          <FeatureListItem>
                            <CheckCircle />
                            <span>{t('pricing.pro.f5')}</span>
                          </FeatureListItem>
                          <FeatureListItem>
                            <CheckCircle />
                            <span>{t('pricing.pro.f6')}</span>
                          </FeatureListItem>
                        </FeatureList>

                        <div style={{ marginTop: 'auto' }}>
                          <PillButton
                            href="https://guilhermehumberto.gumroad.com/l/nzlwhq"
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="primary"
                            fullWidth
                          >
                            {t('pricing.pro.cta')}
                          </PillButton>
                        </div>
                      </PricingCard>
                    </GradientCardWrap>
                  </BentoHalves>
                </ContentL>

                {/* FAQ Accordion */}
                <ContentL $center id="faq" style={{ paddingTop: '24px' }}>
                  <VerticalSection $alignCenter $gap="sm">
                    <HeadingH2>{t('faq.title')}</HeadingH2>
                    <FaqList>
                      {Array.isArray(faqItems) &&
                        faqItems.map((item, idx) => {
                          const isOpen = openFaq === idx
                          return (
                            <FaqItemCard key={item.q}>
                              <FaqTrigger
                                type="button"
                                aria-expanded={isOpen}
                                onClick={() => setOpenFaq(isOpen ? null : idx)}
                              >
                                <span>{item.q}</span>
                                <FaqChevron
                                  $open={isOpen}
                                  width="18"
                                  height="18"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path d="m6 9 6 6 6-6" />
                                </FaqChevron>
                              </FaqTrigger>
                              {isOpen && <FaqAnswer>{item.a}</FaqAnswer>}
                            </FaqItemCard>
                          )
                        })}
                    </FaqList>
                  </VerticalSection>
                </ContentL>
              </VerticalSection>
            </Container>
          </Section>
        </Main>

        {/* 9. SIGNATURE DARK FOOTER */}
        <Section as="footer" $bg="footer">
          <Container>
            <ContentXL $center>
              <VerticalSection $gap="lg">
                <FooterTop>
                  <HeadingH2>{t('footer.topTitle')}</HeadingH2>
                  <ReviewSummary $bright>
                    <SmallText style={{ color: 'var(--foreground)' }}>{t('footer.topReview')}</SmallText>
                  </ReviewSummary>
                </FooterTop>

                <FooterBentoRow>
                  <FooterCtaBox>
                    <DownloadDropdown label={t('footer.ctaBtn')} variant="white" />
                  </FooterCtaBox>

                  <FooterQuoteBox>
                    <FooterQuoteText>{t('footer.quote')}</FooterQuoteText>
                    <FooterAuthorRow>
                      <FooterAvatar src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/logo.png`} alt="MetisArch" />
                      <div>
                        <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--foreground)' }}>
                          {t('footer.quoteAuthor')}
                        </div>
                        <div style={{ fontSize: '13px', color: 'var(--foreground-muted)' }}>
                          {t('footer.quoteRole')}
                        </div>
                      </div>
                    </FooterAuthorRow>
                  </FooterQuoteBox>
                </FooterBentoRow>

                <FooterMenus>
                  <FooterMenuCol>
                    <FooterMenuTitle>{t('footer.col1Title')}</FooterMenuTitle>
                    <FooterMenuLink href="#pillars">{t('footer.links.pillars')}</FooterMenuLink>
                    <FooterMenuLink href="#showcase">{t('footer.links.showcase')}</FooterMenuLink>
                    <FooterMenuLink href="#integrations">{t('footer.links.integrations')}</FooterMenuLink>
                    <FooterMenuLink href="#pricing">{t('footer.links.pricing')}</FooterMenuLink>
                  </FooterMenuCol>

                  <FooterMenuCol>
                    <FooterMenuTitle>{t('footer.col2Title')}</FooterMenuTitle>
                    <FooterMenuLink href="#workflows">{t('footer.links.workflows')}</FooterMenuLink>
                    <FooterMenuLink href="#faq">{t('footer.links.faq')}</FooterMenuLink>
                    <FooterMenuLink
                      href="https://guilhermehumberto.gumroad.com/l/nzlwhq"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t('footer.links.license')}
                    </FooterMenuLink>
                  </FooterMenuCol>

                  <FooterMenuCol>
                    <FooterMenuTitle>{t('footer.col3Title')}</FooterMenuTitle>
                    <FooterMenuLink href={APP_RELEASE_CONFIG.files.windows.url}>
                      {t('hero.downloadMenu.windows')}
                    </FooterMenuLink>
                    <FooterMenuLink href={APP_RELEASE_CONFIG.files.linuxDeb.url}>
                      {t('hero.downloadMenu.linuxDeb')}
                    </FooterMenuLink>
                    <FooterMenuLink href={APP_RELEASE_CONFIG.files.linuxAppImage.url}>
                      {t('hero.downloadMenu.linuxAppImage')}
                    </FooterMenuLink>
                    <FooterMenuLink href={APP_RELEASE_CONFIG.releasesPageUrl} target="_blank" rel="noopener noreferrer">
                      {t('hero.downloadMenu.mac')}
                    </FooterMenuLink>
                  </FooterMenuCol>

                  <FooterMenuCol>
                    <FooterMenuTitle>{t('footer.col4Title')}</FooterMenuTitle>
                    <FooterMenuLink href={APP_RELEASE_CONFIG.releasesPageUrl} target="_blank" rel="noopener noreferrer">
                      {t('footer.links.releases')}
                    </FooterMenuLink>
                    <FooterMenuLink href={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/llms.txt`}>
                      {t('footer.links.llms')}
                    </FooterMenuLink>
                    <FooterMenuBtn
                      type="button"
                      onClick={() => void changeAppLanguage(isPt ? AppLanguage.EnUS : AppLanguage.PtBR)}
                    >
                      {t('footer.links.switchLang')}
                    </FooterMenuBtn>
                  </FooterMenuCol>
                </FooterMenus>

                <div>
                  <FooterBottom>
                    <FooterBottomLeft>
                      <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <img
                          src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/logo.png`}
                          alt="MetisArch Logo"
                          width={24}
                          height={24}
                          style={{ borderRadius: '50%' }}
                        />
                        <span
                          className="font-cal"
                          style={{ fontSize: '14px', letterSpacing: '0.1em', color: 'var(--foreground)' }}
                        >
                          METISARCH
                        </span>
                      </Link>
                    </FooterBottomLeft>

                    <SmallText>
                      © {new Date().getFullYear()} MetisArch. {t('footer.rights')}
                    </SmallText>
                  </FooterBottom>

                  <FooterDisclaimer>{t('footer.story')}</FooterDisclaimer>
                </div>
              </VerticalSection>
            </ContentXL>
          </Container>
        </Section>
      </PageWrapper>
    </>
  )
}
