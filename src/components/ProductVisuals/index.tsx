import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  AlertBox,
  AlertText,
  AlertTitle,
  AppShotWrapper,
  CompareBox,
  CompareLabel,
  CompareVal,
  CurationActionBtn,
  CurationBadge,
  CurationBar,
  CurationCompareGrid,
  CurationCopy,
  CurationText,
  DashboardBody,
  DashboardFrame,
  DashboardMain,
  DashboardSidebar,
  DashboardTopBar,
  DiffLine,
  Dot,
  GraphicCanvas,
  GraphicTextureSvg,
  HitCard,
  HitFile,
  HitHeader,
  HitScore,
  HitSnippet,
  LiveDot,
  LivePill,
  OffsetWindowCard,
  QueryBox,
  QueryEyebrow,
  QueryHeader,
  QueryLatency,
  QueryPrompt,
  ShotBadge,
  ShotBody,
  ShotFakeBtn,
  ShotFooterBar,
  ShotHeader,
  ShotRow,
  ShotRowTag,
  ShotRowTitle,
  ShotTitle,
  SideLabel,
  SourceItem,
  SourceMeta,
  SourceName,
  TopBarTitle,
  TrafficDots,
  WorkspaceItem,
} from './styles'

interface SourceObj {
  name: string
  meta: string
}

export const HeroDashboardMockup: React.FC = () => {
  const { t } = useTranslation()
  const [selectedWs, setSelectedWs] = useState(0)
  const [approved, setApproved] = useState(false)

  const sidebarItems = t('hero.dashboard.sidebarItems', { returnObjects: true }) as string[]
  const sources = t('hero.dashboard.sources', { returnObjects: true }) as SourceObj[]

  return (
    <DashboardFrame aria-label={t('hero.dashboard.appTitle')}>
      <DashboardTopBar>
        <TrafficDots>
          <Dot $color="#f04438" />
          <Dot $color="#f79009" />
          <Dot $color="#12b76a" />
        </TrafficDots>
        <TopBarTitle>{t('hero.dashboard.appTitle')}</TopBarTitle>
        <LivePill>
          <LiveDot />
          {t('hero.dashboard.mcpStatus')}
        </LivePill>
      </DashboardTopBar>

      <DashboardBody>
        <DashboardSidebar>
          <div>
            <SideLabel>{t('hero.dashboard.sidebarTitle')}</SideLabel>
            {Array.isArray(sidebarItems) &&
              sidebarItems.map((item, idx) => (
                <WorkspaceItem
                  key={item}
                  type="button"
                  $active={selectedWs === idx}
                  onClick={() => setSelectedWs(idx)}
                >
                  <span style={{ color: selectedWs === idx ? '#b692f6' : '#636a79' }}>◆</span>
                  <span>{item}</span>
                </WorkspaceItem>
              ))}
          </div>

          <div>
            <SideLabel>{t('hero.dashboard.sourcesTitle')}</SideLabel>
            {Array.isArray(sources) &&
              sources.map((src) => (
                <SourceItem key={src.name}>
                  <SourceName>{src.name}</SourceName>
                  <SourceMeta>{src.meta}</SourceMeta>
                </SourceItem>
              ))}
          </div>
        </DashboardSidebar>

        <DashboardMain>
          <QueryBox>
            <QueryHeader>
              <QueryEyebrow>{t('hero.dashboard.queryLabel')}</QueryEyebrow>
              <QueryLatency>{t('hero.dashboard.hitsBadge')}</QueryLatency>
            </QueryHeader>
            <QueryPrompt>{t('hero.dashboard.queryText')}</QueryPrompt>
          </QueryBox>

          <HitCard>
            <HitHeader>
              <HitFile>{t('hero.dashboard.hit1File')}</HitFile>
              <HitScore>{t('hero.dashboard.hit1Score')}</HitScore>
            </HitHeader>
            <HitSnippet>{t('hero.dashboard.hit1Snippet')}</HitSnippet>
          </HitCard>

          <HitCard>
            <HitHeader>
              <HitFile>{t('hero.dashboard.hit2File')}</HitFile>
              <HitScore>{t('hero.dashboard.hit2Score')}</HitScore>
            </HitHeader>
            <HitSnippet>{t('hero.dashboard.hit2Snippet')}</HitSnippet>
          </HitCard>

          <CurationBar>
            <CurationCopy>
              <CurationBadge>{t('hero.dashboard.curationBadge')}</CurationBadge>
              <CurationText>{t('hero.dashboard.curationText')}</CurationText>
            </CurationCopy>
            <CurationActionBtn type="button" $approved={approved} onClick={() => setApproved((prev) => !prev)}>
              {approved ? '✓ RAG Atualizado' : t('hero.dashboard.curationBtn')}
            </CurationActionBtn>
          </CurationBar>
        </DashboardMain>
      </DashboardBody>
    </DashboardFrame>
  )
}

interface FeatureAppShotProps {
  variant: 'rag' | 'audit' | 'curation'
}

export const FeatureAppShot: React.FC<FeatureAppShotProps> = ({ variant }) => {
  const { t } = useTranslation()

  const cardIdx = variant === 'rag' ? 0 : variant === 'audit' ? 1 : 2
  const hits = t('showcase.cards.0.mockupHits', { returnObjects: true }) as {
    title: string
    tag: string
    status: 'hit' | 'miss'
  }[]

  return (
    <AppShotWrapper>
      <GraphicCanvas $variant={variant}>
        <GraphicTextureSvg viewBox="0 0 600 440" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0 90 C150 20, 320 180, 600 70 L600 440 L0 440 Z"
            fill="rgba(255,255,255,0.14)"
          />
          <path
            d="M0 240 C200 150, 410 310, 600 200 L600 440 L0 440 Z"
            fill="rgba(12,14,20,0.38)"
          />
          <circle cx="480" cy="95" r="110" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
          <circle cx="480" cy="95" r="165" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        </GraphicTextureSvg>
      </GraphicCanvas>

      <OffsetWindowCard>
        <ShotHeader>
          <ShotTitle>{t(`showcase.cards.${cardIdx}.mockupTitle`)}</ShotTitle>
          <ShotBadge $tone={variant === 'audit' ? 'danger' : variant === 'curation' ? 'success' : 'brand'}>
            {t(`showcase.cards.${cardIdx}.mockupBadge`)}
          </ShotBadge>
        </ShotHeader>

        {variant === 'rag' && (
          <ShotBody>
            <QueryBox>
              <QueryPrompt>“{t('showcase.cards.0.mockupQuery')}”</QueryPrompt>
            </QueryBox>
            {Array.isArray(hits) &&
              hits.map((h) => (
                <ShotRow key={h.title} $muted={h.status === 'miss'}>
                  <ShotRowTitle>{h.title}</ShotRowTitle>
                  <ShotRowTag $tone={h.status}>{h.tag}</ShotRowTag>
                </ShotRow>
              ))}
            <ShotFooterBar>● {t('showcase.cards.0.mockupFooter')}</ShotFooterBar>
          </ShotBody>
        )}

        {variant === 'audit' && (
          <ShotBody>
            <DiffLine $type="remove">{t('showcase.cards.1.mockupDiffOld')}</DiffLine>
            <DiffLine $type="add">{t('showcase.cards.1.mockupDiffNew')}</DiffLine>
            <AlertBox>
              <AlertTitle>{t('showcase.cards.1.mockupAlertTitle')}</AlertTitle>
              <AlertText>{t('showcase.cards.1.mockupAlertBody')}</AlertText>
            </AlertBox>
            <ShotFooterBar style={{ color: '#32d583', borderColor: 'var(--success-border)' }}>
              {t('showcase.cards.1.mockupFix')}
            </ShotFooterBar>
          </ShotBody>
        )}

        {variant === 'curation' && (
          <ShotBody>
            <CurationCompareGrid>
              <CompareBox $tone="old">
                <CompareLabel $tone="old">{t('showcase.cards.2.mockupOldLabel')}</CompareLabel>
                <CompareVal>{t('showcase.cards.2.mockupOldVal')}</CompareVal>
              </CompareBox>
              <CompareBox $tone="new">
                <CompareLabel $tone="new">{t('showcase.cards.2.mockupNewLabel')}</CompareLabel>
                <CompareVal>{t('showcase.cards.2.mockupNewVal')}</CompareVal>
              </CompareBox>
            </CurationCompareGrid>
            <ShotFakeBtn>{t('showcase.cards.2.mockupBtn')}</ShotFakeBtn>
            <ShotFooterBar>{t('showcase.cards.2.mockupFooter')}</ShotFooterBar>
          </ShotBody>
        )}
      </OffsetWindowCard>
    </AppShotWrapper>
  )
}
