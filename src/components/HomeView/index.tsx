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
import { SITE_CONFIG, getAbsoluteUrl, getAssetUrl } from '@/config/site'
import { trackEvent } from '@/utils/analytics'
import { Header } from '@/components/Header'
import { DownloadDropdown } from '@/components/DownloadDropdown'
import { PillButton } from '@/components/PillButton'
import { FeatureAppShot } from '@/components/ProductVisuals'
import { HeroPreview } from '@/components/HeroPreview'
import {
  AppCardBody,
  AppCardHorizontal,
  BentoHalves,
  BentoThirds,
  BodyText,
  BulletCheck,
  BulletItem,
  BulletList,
  ClosingCtaBox,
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
  Eyebrow,
  FaqAnswer,
  FaqChevron,
  FaqItemCard,
  FaqList,
  FaqTrigger,
  FeatureList,
  FeatureListItem,
  FooterBottom,
  FooterBottomLeft,
  FooterDisclaimer,
  FooterMenuBtn,
  FooterMenuCol,
  FooterMenuLink,
  FooterMenus,
  FooterMenuTitle,
  GradientCardWrap,
  HeadingH2,
  HeadingH5,
  HeroAmbientLayer,
  HeroBadge,
  HeroCenterWrap,
  HeroCtaRow,
  HeroGridMesh,
  HeroRadialGlow,
  HeroSection,
  HeroTitle,
  IconCard,
  IconCardBadge,
  IconCardBody,
  IconCardDesc,
  IconCardTitle,
  Main,
  MutedSpan,
  PageWrapper,
  PartnerDot,
  PlanBadge,
  PriceAmount,
  PriceLine,
  PricingCard,
  PricingHeader,
  Section,
  SecurityGrid,
  SmallText,
  StepTag,
  TrustLine,
  VerticalBento,
  VerticalContent,
  VerticalSection,
} from './styles'

interface ShowcaseCard {
  step: string
  title: string
  desc: string
  bullets: string[]
  cta: string
}

interface SecurityItem {
  title: string
  desc: string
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

const SHOWCASE_VARIANTS: ('rag' | 'audit' | 'curation')[] = ['rag', 'audit', 'curation']
const SHOWCASE_LINKS = ['#pricing', '#security', '#pricing']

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

const SECURITY_ICONS = [
  <svg key="lock" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>,
  <svg key="eye" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
    <line x1="1" x2="23" y1="1" y2="23" />
  </svg>,
  <svg key="key" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="7.5" cy="15.5" r="5.5" />
    <path d="m21 2-9.6 9.6" />
    <path d="m15.5 7.5 3 3L22 7l-3-3" />
  </svg>,
  <svg key="server" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
    <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
    <line x1="6" x2="6.01" y1="6" y2="6" />
    <line x1="6" x2="6.01" y1="18" y2="18" />
  </svg>,
]

export const HomeView: React.FC = () => {
  const { t, i18n } = useTranslation()
  const isPt = i18n.language !== AppLanguage.EnUS

  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const showcaseCards = t('showcase.cards', { returnObjects: true }) as ShowcaseCard[]
  const securityItems = t('security.items', { returnObjects: true }) as SecurityItem[]
  const integrationClients = t('integrations.clients', { returnObjects: true }) as IntegrationClient[]
  const integrationPillars = t('integrations.pillars', { returnObjects: true }) as IntegrationPillar[]
  const comparisonRows = t('comparison.rows', { returnObjects: true }) as ComparisonRow[]
  const faqItems = t('faq.items', { returnObjects: true }) as { q: string; a: string }[]

  const canonicalUrl = getAbsoluteUrl('/')
  const ogImageUrl = getAssetUrl(SITE_CONFIG.ogImagePath)

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          name: SITE_CONFIG.name,
          url: canonicalUrl,
          inLanguage: isPt ? 'pt-BR' : 'en-US',
          description: t('meta.description'),
        },
        {
          '@type': 'SoftwareApplication',
          name: SITE_CONFIG.name,
          url: canonicalUrl,
          image: ogImageUrl,
          applicationCategory: 'ProductivityApplication',
          operatingSystem: 'Windows, macOS, Linux, Docker',
          description: t('meta.description'),
          offers: {
            '@type': 'Offer',
            name: t('pricing.free.name'),
            price: '0',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
            description: t('pricing.free.desc'),
          },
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
    [t, faqItems, canonicalUrl, ogImageUrl, isPt]
  )

  return (
    <>
      <Head>
        <title>{t('meta.title')}</title>
        <meta name="description" content={t('meta.description')} />
        <meta name="keywords" content={t('meta.keywords')} />
        <meta name="author" content="MetisArch" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <link rel="canonical" href={canonicalUrl} />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_CONFIG.name} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={t('meta.title')} />
        <meta property="og:description" content={t('meta.description')} />
        <meta property="og:image" content={ogImageUrl} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="512" />
        <meta property="og:image:height" content="512" />
        <meta property="og:image:alt" content={t('meta.ogImageAlt')} />
        <meta property="og:locale" content={t('meta.locale')} />
        <meta property="og:locale:alternate" content={isPt ? 'en_US' : 'pt_BR'} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t('meta.title')} />
        <meta name="twitter:description" content={t('meta.description')} />
        <meta name="twitter:image" content={ogImageUrl} />
        <meta name="twitter:image:alt" content={t('meta.ogImageAlt')} />

        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>

      <PageWrapper>
        <Header />

        <Main>
          {/* 1. HERO + INTERACTIVE PRODUCT PREVIEW */}
          <HeroSection $bg="base">
            <HeroAmbientLayer aria-hidden="true">
              <HeroGridMesh />
              <HeroRadialGlow />
            </HeroAmbientLayer>

            <Container>
              <HeroCenterWrap>
                <VerticalContent $align="center" $gap={26}>
                  <HeroBadge>
                    <PartnerDot />
                    {t('hero.badge')}
                  </HeroBadge>

                  <HeroTitle>{t('hero.title')}</HeroTitle>

                  <BodyText style={{ maxWidth: '600px' }}>{t('hero.lead')}</BodyText>

                  <HeroCtaRow>
                    <DownloadDropdown label={t('hero.primaryCta')} align="center" />
                    <PillButton href="#pricing" variant="secondary">
                      {t('hero.secondaryCta')}
                    </PillButton>
                  </HeroCtaRow>

                  <TrustLine>{t('hero.trustLine')}</TrustLine>

                  <HeroPreview />
                </VerticalContent>
              </HeroCenterWrap>
            </Container>
          </HeroSection>

          {/* 2. COMPATIBILITY + OPEN ARCHITECTURE */}
          <Section $bg="gradient" id="integrations">
            <Container>
              <VerticalSection $alignCenter $gap="sm">
                <ContentM $center>
                  <VerticalContent $align="center" $gap={14}>
                    <Eyebrow>{t('integrations.eyebrow')}</Eyebrow>
                    <HeadingH2>
                      {t('integrations.titleMain')} <MutedSpan>{t('integrations.titleMuted')}</MutedSpan>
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
                          <IconCardBadge>
                            {INTEGRATION_PILLAR_ICONS[idx % INTEGRATION_PILLAR_ICONS.length]}
                          </IconCardBadge>
                          <IconCardBody>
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

          {/* 3. THREE GUARDRAILS (REFINED DARK SHOWCASE) */}
          <Section $bg="neutral" id="showcase">
            <Container>
              <VerticalSection $alignCenter>
                <ContentM $center>
                  <VerticalContent $align="center" $gap={14}>
                    <Eyebrow>{t('showcase.eyebrow')}</Eyebrow>
                    <HeadingH2>
                      {t('showcase.titleMain')} <MutedSpan>{t('showcase.titleMuted')}</MutedSpan>
                    </HeadingH2>
                    <BodyText>{t('showcase.subtitle')}</BodyText>
                  </VerticalContent>
                </ContentM>

                <ContentXL $center>
                  <VerticalBento>
                    {Array.isArray(showcaseCards) &&
                      showcaseCards.map((card, idx) => (
                        <AppCardHorizontal key={card.title}>
                          <AppCardBody>
                            <VerticalContent $align="left" $gap={14}>
                              <StepTag>{card.step}</StepTag>
                              <HeadingH5>{card.title}</HeadingH5>
                              <BodyText style={{ fontSize: '15px' }}>{card.desc}</BodyText>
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

          {/* 4. SECURITY & PRIVACY (PROMOTED FROM FAQ) */}
          <Section $bg="base" id="security">
            <Container>
              <VerticalSection $alignCenter $gap="sm">
                <ContentM $center>
                  <VerticalContent $align="center" $gap={14}>
                    <Eyebrow>{t('security.eyebrow')}</Eyebrow>
                    <HeadingH2>
                      {t('security.titleMain')} <MutedSpan>{t('security.titleMuted')}</MutedSpan>
                    </HeadingH2>
                    <BodyText>{t('security.subtitle')}</BodyText>
                  </VerticalContent>
                </ContentM>

                <ContentL $center>
                  <SecurityGrid>
                    {Array.isArray(securityItems) &&
                      securityItems.map((item, idx) => (
                        <IconCard key={item.title}>
                          <IconCardBadge>{SECURITY_ICONS[idx % SECURITY_ICONS.length]}</IconCardBadge>
                          <IconCardBody>
                            <IconCardTitle>{item.title}</IconCardTitle>
                            <IconCardDesc>{item.desc}</IconCardDesc>
                          </IconCardBody>
                        </IconCard>
                      ))}
                  </SecurityGrid>
                </ContentL>
              </VerticalSection>
            </Container>
          </Section>

          {/* 5. COMPARISON TABLE */}
          <Section $bg="neutral" id="compare">
            <Container>
              <VerticalSection $alignCenter $gap="sm">
                <ContentM $center>
                  <VerticalContent $align="center" $gap={14}>
                    <Eyebrow>{t('comparison.eyebrow')}</Eyebrow>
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

          {/* 6. PRICING + 7. FAQ */}
          <Section $bg="base" id="pricing">
            <Container>
              <VerticalSection $alignCenter>
                <ContentM $center>
                  <VerticalContent $align="center" $gap={14}>
                    <Eyebrow>{t('pricing.eyebrow')}</Eyebrow>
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

                    {/* Professional Plan */}
                    <GradientCardWrap>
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
                            onClick={() => trackEvent('license_click', { location: 'pricing' })}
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
                    <VerticalContent $align="center" $gap={10}>
                      <Eyebrow>{t('faq.eyebrow')}</Eyebrow>
                      <HeadingH2>{t('faq.title')}</HeadingH2>
                    </VerticalContent>
                    <FaqList>
                      {Array.isArray(faqItems) &&
                        faqItems.map((item, idx) => {
                          const isOpen = openFaq === idx
                          return (
                            <FaqItemCard key={item.q}>
                              <FaqTrigger
                                type="button"
                                aria-expanded={isOpen}
                                onClick={() => {
                                  if (!isOpen) {
                                    trackEvent('faq_open', { index: idx, question: item.q })
                                  }
                                  setOpenFaq(isOpen ? null : idx)
                                }}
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

        {/* 8. CLEAN CLOSING CTA + FOOTER */}
        <Section as="footer" $bg="footer">
          <Container>
            <ContentXL $center>
              <VerticalSection $gap="lg">
                <ClosingCtaBox>
                  <HeadingH2>{t('footer.topTitle')}</HeadingH2>
                  <BodyText style={{ maxWidth: '560px' }}>{t('footer.topSubtitle')}</BodyText>
                  <HeroCtaRow>
                    <DownloadDropdown label={t('footer.ctaPrimary')} align="center" />
                    <PillButton href="/docs" variant="secondary">
                      {t('footer.ctaSecondary')}
                    </PillButton>
                  </HeroCtaRow>
                </ClosingCtaBox>

                <FooterMenus>
                  <FooterMenuCol>
                    <FooterMenuTitle>{t('footer.col1Title')}</FooterMenuTitle>
                    <FooterMenuLink href="#integrations">{t('footer.links.pillars')}</FooterMenuLink>
                    <FooterMenuLink href="#showcase">{t('footer.links.showcase')}</FooterMenuLink>
                    <FooterMenuLink href="#security">{t('footer.links.security')}</FooterMenuLink>
                    <FooterMenuLink href="#pricing">{t('footer.links.pricing')}</FooterMenuLink>
                  </FooterMenuCol>

                  <FooterMenuCol>
                    <FooterMenuTitle>{t('footer.col2Title')}</FooterMenuTitle>
                    <FooterMenuLink href="#compare">{t('footer.links.compare')}</FooterMenuLink>
                    <FooterMenuLink href="#faq">{t('footer.links.faq')}</FooterMenuLink>
                    <FooterMenuLink
                      href="https://guilhermehumberto.gumroad.com/l/nzlwhq"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('license_click', { location: 'footer' })}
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
                      onClick={() => {
                        const nextLang = isPt ? AppLanguage.EnUS : AppLanguage.PtBR
                        trackEvent('language_switch', {
                          from: isPt ? AppLanguage.PtBR : AppLanguage.EnUS,
                          to: nextLang,
                          location: 'footer',
                        })
                        void changeAppLanguage(nextLang)
                      }}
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
