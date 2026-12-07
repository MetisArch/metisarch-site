import React from 'react'
import Head from 'next/head'
import { useTranslation } from 'react-i18next'
import { Header } from '@/components/Header'
import {
  BulletList,
  CalloutBox,
  CodeSnippet,
  DetailCardsGrid,
  DetailMiniBody,
  DetailMiniCard,
  DetailMiniTitle,
  DocsAmbientLayer,
  DocsBadge,
  DocsContent,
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

export const DocsView: React.FC = () => {
  const { t } = useTranslation()
  const rawSections = t('docs.sections', { returnObjects: true })
  const sections = Array.isArray(rawSections) ? (rawSections as DocsSectionData[]) : []

  return (
    <DocsPageRoot>
      <Head>
        <title>{t('docs.metaTitle')}</title>
        <meta name="description" content={t('docs.metaDesc')} />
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
        </DocsHero>

        <DocsGrid>
          <DocsSidebar aria-label={t('docs.sidebarTitle')}>
            <SidebarHeading>{t('docs.sidebarTitle')}</SidebarHeading>
            {sections.map((section) => (
              <SidebarLink key={section.id} href={`#${section.id}`}>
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
                    {sub.paragraphs?.map((p) => (
                      <SectionParagraph key={p}>{p}</SectionParagraph>
                    ))}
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
                    {sub.code && <CodeSnippet>{sub.code}</CodeSnippet>}
                  </div>
                ))}
                {section.code && <CodeSnippet>{section.code}</CodeSnippet>}
                {section.callout && <CalloutBox>{section.callout}</CalloutBox>}
              </DocsSection>
            ))}
          </DocsContent>
        </DocsGrid>
      </DocsShell>
    </DocsPageRoot>
  )
}
