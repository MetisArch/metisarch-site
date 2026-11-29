import React, { useMemo, useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import { changeAppLanguage } from '@/i18n'
import { AppLanguage } from '@/i18n/constants'
import { APP_RELEASE_CONFIG } from '@/config/releases'
import { Header } from '@/components/Header'
import { DownloadDropdown } from '@/components/DownloadDropdown'
import { PillButton } from '@/components/PillButton'
import { FeatureAppShot } from '@/components/ProductVisuals'
import {
  AppCardBody,
  AppCardHorizontal,
  BentoHalves,
  BentoThirds,
  BodyText,
  BulletCheck,
  BulletItem,
  BulletList,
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
  HeadingH1,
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
  LogoBox,
  LogoBoxCaption,
  LogoBoxCenter,
  LogoBoxDesc,
  LogoBoxGrid,
  LogoBoxIcon,
  LogoBoxName,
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
  QuoteCard,
  QuoteCardBody,
  QuoteCardFooter,
  QuoteMetricBlock,
  QuoteMetricSub,
  QuoteMetricValue,
  QuoteSliderSection,
  QuoteSnippetCard,
  QuoteSnippetLabel,
  QuoteText,
  QuoteVisualBadge,
  QuoteVisualPanel,
  ReviewSummary,
  Section,
  SliderControls,
  SliderIconBtn,
  SmallText,
  StarsRow,
  StepNum,
  TemplateCard,
  TemplateCategory,
  TemplateGrid,
  TemplateTitle,
  VerticalBento,
  VerticalContent,
  VerticalSection,
  WorkflowModalCard,
  WorkflowModalOverlay,
  WorkflowStepItem,
} from './styles'

interface PillarItem {
  title: string
  desc: string
}

interface QuoteSlide {
  badge: string
  metric: string
  metricSub: string
  quote: string
  author: string
  role: string
  snippetLabel: string
  snippetLines: string[]
}

interface ShowcaseCard {
  title: string
  bullets: string[]
  cta: string
}

interface EcosystemItem {
  category: string
  name: string
  sub: string
}

interface WorkflowItem {
  category: string
  title: string
  summary: string
  steps: string[]
}

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
)

const FiveStars = () => (
  <StarsRow aria-hidden="true">
    <StarIcon />
    <StarIcon />
    <StarIcon />
    <StarIcon />
    <StarIcon />
  </StarsRow>
)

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

const ECOSYSTEM_ICONS = [
  /* Regras de negócio */
  <svg
    key="business-rules"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>,
  /* Produto */
  <svg key="product" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>,
  /* Desenvolvimento */
  <svg key="dev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>,
  /* Arquitetura */
  <svg key="arch" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
    <rect width="7" height="7" x="3" y="3" rx="1" />
    <rect width="7" height="7" x="14" y="3" rx="1" />
    <rect width="7" height="7" x="14" y="14" rx="1" />
    <rect width="7" height="7" x="3" y="14" rx="1" />
  </svg>,
  /* Onboarding */
  <svg key="onboarding" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
  </svg>,
  /* Suporte técnico */
  <svg key="support" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>,
  /* Assistentes de IA */
  <svg key="ai" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
    <rect width="16" height="16" x="4" y="4" rx="2" />
    <rect width="6" height="6" x="9" y="9" rx="1" />
    <path d="M15 2v2" />
    <path d="M15 20v2" />
    <path d="M2 15h2" />
    <path d="M2 9h2" />
    <path d="M20 15h2" />
    <path d="M20 9h2" />
    <path d="M9 2v2" />
    <path d="M9 20v2" />
  </svg>,
  /* Uso pessoal */
  <svg key="personal" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>,
]

const SHOWCASE_VARIANTS: ('rag' | 'audit' | 'curation')[] = ['rag', 'audit', 'curation']
const SHOWCASE_LINKS = ['#workflows', '#faq', '#pricing']

export const HomeView: React.FC = () => {
  const { t, i18n } = useTranslation()
  const isPt = i18n.language !== AppLanguage.EnUS

  const [activeSlide, setActiveSlide] = useState(0)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [selectedWorkflow, setSelectedWorkflow] = useState<WorkflowItem | null>(null)

  const pillars = t('pillars.items', { returnObjects: true }) as PillarItem[]
  const slides = t('quoteSection.slides', { returnObjects: true }) as QuoteSlide[]
  const showcaseCards = t('showcase.cards', { returnObjects: true }) as ShowcaseCard[]
  const ecosystemItems = t('ecosystem.items', { returnObjects: true }) as EcosystemItem[]
  const workflows = t('workflows.items', { returnObjects: true }) as WorkflowItem[]
  const faqItems = t('faq.items', { returnObjects: true }) as { q: string; a: string }[]

  const currentSlide = Array.isArray(slides) && slides.length > 0 ? slides[activeSlide % slides.length] : null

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

  const handlePrevSlide = () => {
    if (!Array.isArray(slides) || slides.length === 0) return
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const handleNextSlide = () => {
    if (!Array.isArray(slides) || slides.length === 0) return
    setActiveSlide((prev) => (prev + 1) % slides.length)
  }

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

                  <HeadingH1>{t('hero.title')}</HeadingH1>

                  <BodyText style={{ maxWidth: '600px' }}>{t('hero.lead')}</BodyText>

                  <HeroCtaRow>
                    <DownloadDropdown label={t('hero.primaryCta')} align="center" />
                    <PillButton href="#pricing" variant="secondary">
                      {t('hero.secondaryCta')}
                    </PillButton>
                  </HeroCtaRow>

                  <ReviewSummary>
                    <FiveStars />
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

          {/* 3. QUOTE & VALUE SLIDER SECTION (1fr / 2fr split) */}
          <Section $bg="base">
            <Container>
              <QuoteSliderSection>
                <VerticalContent $align="left" $gap={24}>
                  <HeadingH2>{t('quoteSection.title')}</HeadingH2>
                  <PillButton href="#showcase" variant="secondary">
                    {t('quoteSection.cta')}
                  </PillButton>
                  <ReviewSummary>
                    <FiveStars />
                    <SmallText>{t('quoteSection.reviewLabel')}</SmallText>
                  </ReviewSummary>
                </VerticalContent>

                {currentSlide && (
                  <QuoteCard>
                    <QuoteVisualPanel>
                      <QuoteVisualBadge>{currentSlide.badge}</QuoteVisualBadge>

                      <QuoteMetricBlock>
                        <QuoteMetricValue>{currentSlide.metric}</QuoteMetricValue>
                        <QuoteMetricSub>{currentSlide.metricSub}</QuoteMetricSub>
                      </QuoteMetricBlock>

                      <QuoteSnippetCard>
                        <QuoteSnippetLabel>{currentSlide.snippetLabel}</QuoteSnippetLabel>
                        {currentSlide.snippetLines.map((line) => (
                          <div key={line}>{line}</div>
                        ))}
                      </QuoteSnippetCard>
                    </QuoteVisualPanel>

                    <QuoteCardBody>
                      <QuoteText>{currentSlide.quote}</QuoteText>

                      <QuoteCardFooter>
                        <div>
                          <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--foreground)' }}>
                            {currentSlide.author}
                          </div>
                          <div style={{ fontSize: '13.5px', color: 'var(--foreground-muted)' }}>
                            {currentSlide.role}
                          </div>
                        </div>

                        <SliderControls>
                          <SliderIconBtn
                            type="button"
                            aria-label={t('quoteSection.prevAria')}
                            onClick={handlePrevSlide}
                          >
                            <svg
                              width="15"
                              height="15"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="m15 18-6-6 6-6" />
                            </svg>
                          </SliderIconBtn>
                          <SliderIconBtn
                            type="button"
                            aria-label={t('quoteSection.nextAria')}
                            onClick={handleNextSlide}
                          >
                            <svg
                              width="15"
                              height="15"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="m9 18 6-6-6-6" />
                            </svg>
                          </SliderIconBtn>
                        </SliderControls>
                      </QuoteCardFooter>
                    </QuoteCardBody>
                  </QuoteCard>
                )}
              </QuoteSliderSection>
            </Container>
          </Section>

          {/* 4. THREE STACKED HORIZONTAL APP SHOWCASE CARDS */}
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

          {/* 5. ECOSYSTEM COMPATIBILITY 4x2 SQUARE LOGO BOX GRID */}
          <Section $bg="base" id="ecosystem">
            <Container>
              <VerticalSection $alignCenter>
                <ContentL $center>
                  <VerticalContent $align="center" $gap={20}>
                    <HeadingH2>
                      {t('ecosystem.titleMain')} <MutedSpan>{t('ecosystem.titleMuted')}</MutedSpan>
                    </HeadingH2>
                    <ReviewSummary>
                      <FiveStars />
                      <SmallText>{t('ecosystem.reviewLabel')}</SmallText>
                    </ReviewSummary>
                  </VerticalContent>
                </ContentL>

                <ContentXL $center>
                  <LogoBoxGrid>
                    {Array.isArray(ecosystemItems) &&
                      ecosystemItems.map((item, idx) => (
                        <LogoBox key={item.name}>
                          <LogoBoxCaption>{item.category}</LogoBoxCaption>
                          <LogoBoxCenter>
                            <LogoBoxIcon>{ECOSYSTEM_ICONS[idx % ECOSYSTEM_ICONS.length]}</LogoBoxIcon>
                            <LogoBoxName>{item.name}</LogoBoxName>
                          </LogoBoxCenter>
                          <LogoBoxDesc>{item.sub}</LogoBoxDesc>
                        </LogoBox>
                      ))}
                  </LogoBoxGrid>
                </ContentXL>
              </VerticalSection>
            </Container>
          </Section>

          {/* 6. WORKFLOWS GRADIENT-BORDER CARDS + DARK PILL POPOUT CTA */}
          <Section $bg="neutral" id="workflows">
            <Container>
              <VerticalSection $alignCenter $gap="sm">
                <ContentM $center>
                  <VerticalContent $align="center" $gap={16}>
                    <HeadingH2>{t('workflows.title')}</HeadingH2>
                  </VerticalContent>
                </ContentM>

                <ContentXL $center>
                  <TemplateGrid>
                    {Array.isArray(workflows) &&
                      workflows.map((wf, idx) => (
                        <GradientCardWrap key={wf.title} $variant={idx}>
                          <TemplateCard>
                            <div>
                              <TemplateCategory>{wf.category}</TemplateCategory>
                              <TemplateTitle>{wf.title}</TemplateTitle>
                            </div>
                            <PillButton size="compact" variant="primary" onClick={() => setSelectedWorkflow(wf)}>
                              {t('workflows.cardCta')}
                            </PillButton>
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

          {/* 7. PRICING BENTO & FAQ ACCORDION */}
          <Section $bg="base" id="pricing">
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
                    <FiveStars />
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
                    <FooterMenuLink href="#ecosystem">{t('footer.links.ecosystem')}</FooterMenuLink>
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

      {/* Workflow Details Modal */}
      {selectedWorkflow && (
        <WorkflowModalOverlay onClick={() => setSelectedWorkflow(null)}>
          <WorkflowModalCard onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
              <div>
                <TemplateCategory>{selectedWorkflow.category}</TemplateCategory>
                <HeadingH5>{selectedWorkflow.title}</HeadingH5>
              </div>
              <SliderIconBtn
                type="button"
                aria-label={t('hero.dockerModal.closeBtn')}
                onClick={() => setSelectedWorkflow(null)}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </SliderIconBtn>
            </div>

            <BodyText style={{ fontSize: '15px' }}>{selectedWorkflow.summary}</BodyText>

            <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {selectedWorkflow.steps.map((step, i) => (
                <WorkflowStepItem key={step}>
                  <StepNum>{i + 1}</StepNum>
                  <span>{step}</span>
                </WorkflowStepItem>
              ))}
            </ul>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '6px' }}>
              <PillButton variant="secondary" size="compact" onClick={() => setSelectedWorkflow(null)}>
                {t('hero.dockerModal.closeBtn')}
              </PillButton>
              <DownloadDropdown label={t('hero.primaryCta')} size="compact" align="right" />
            </div>
          </WorkflowModalCard>
        </WorkflowModalOverlay>
      )}
    </>
  )
}
