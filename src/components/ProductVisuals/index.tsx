import React from 'react'
import { useTranslation } from 'react-i18next'
import {
  AlertBox,
  AlertText,
  AlertTitle,
  AppShotWrapper,
  CompareBox,
  CompareLabel,
  CompareVal,
  CurationCompareGrid,
  DiffLine,
  GraphicCanvas,
  GraphicTextureSvg,
  OffsetWindowCard,
  QueryBox,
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
} from './styles'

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
          <path d="M0 90 C150 20, 320 180, 600 70 L600 440 L0 440 Z" fill="rgba(255,255,255,0.14)" />
          <path d="M0 240 C200 150, 410 310, 600 200 L600 440 L0 440 Z" fill="rgba(12,14,20,0.38)" />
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
