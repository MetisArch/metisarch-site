import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { trackEvent } from '@/utils/analytics'
import {
  ActionPreviewRow,
  CompareBadge,
  CompareCard,
  CompareColumns,
  CompareFile,
  CompareText,
  ConflictBody,
  ConflictHeading,
  ConflictPanel,
  DiffBlock,
  DiffFileBar,
  DiffLineRow,
  FooterDot,
  MockButton,
  PreviewShell,
  PreviewTabBar,
  PreviewTabBtn,
  PromptCard,
  PromptMeta,
  PromptText,
  ResultCard,
  ResultExcerpt,
  ResultGrid,
  ResultHeader,
  ResultSource,
  ResultTag,
  TrafficDots,
  WindowAddress,
  WindowBody,
  WindowFooter,
  WindowFrame,
  WindowStatusPill,
  WindowTitleGroup,
  WindowTopBar,
} from './styles'

type PreviewTab = 'mcp' | 'audit' | 'curation'

interface McpResultItem {
  source: string
  section: string
  excerpt: string
  status: 'hit' | 'miss'
}

const PREVIEW_TABS: PreviewTab[] = ['mcp', 'audit', 'curation']

export const HeroPreview: React.FC = () => {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState<PreviewTab>('mcp')

  const mcpResults = t('hero.preview.mcp.results', { returnObjects: true }) as McpResultItem[]
  const statusTone = activeTab === 'audit' ? 'danger' : activeTab === 'curation' ? 'warning' : 'brand'

  return (
    <PreviewShell id="preview">
      <PreviewTabBar role="tablist" aria-label={t('hero.badge')}>
        {PREVIEW_TABS.map((tab) => (
          <PreviewTabBtn
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            $active={activeTab === tab}
            onClick={() => {
              setActiveTab(tab)
              trackEvent('preview_tab_change', { tab })
            }}
          >
            {t(`hero.previewTabs.${tab}`)}
          </PreviewTabBtn>
        ))}
      </PreviewTabBar>

      <WindowFrame role="tabpanel">
        <WindowTopBar>
          <WindowTitleGroup>
            <TrafficDots aria-hidden="true">
              <i />
              <i />
              <i />
            </TrafficDots>
            <WindowAddress>{t(`hero.preview.${activeTab}.windowTitle`)}</WindowAddress>
          </WindowTitleGroup>
          <WindowStatusPill $tone={statusTone}>{t(`hero.preview.${activeTab}.badge`)}</WindowStatusPill>
        </WindowTopBar>

        {activeTab === 'mcp' && (
          <WindowBody>
            <PromptCard>
              <PromptMeta>
                <span>{t('hero.preview.mcp.promptLabel')}</span>
                <span style={{ color: 'var(--foreground-subtle)' }}>{t('hero.preview.mcp.statusText')}</span>
              </PromptMeta>
              <PromptText>“{t('hero.preview.mcp.prompt')}”</PromptText>
            </PromptCard>

            <ResultGrid>
              {Array.isArray(mcpResults) &&
                mcpResults.map((item) => (
                  <ResultCard key={item.source} $muted={item.status === 'miss'}>
                    <ResultHeader>
                      <ResultSource>{item.source}</ResultSource>
                      <ResultTag $tone={item.status}>{item.section}</ResultTag>
                    </ResultHeader>
                    <ResultExcerpt>{item.excerpt}</ResultExcerpt>
                  </ResultCard>
                ))}
            </ResultGrid>
          </WindowBody>
        )}

        {activeTab === 'audit' && (
          <WindowBody>
            <DiffBlock>
              <DiffFileBar>{t('hero.preview.audit.diffFile')}</DiffFileBar>
              <DiffLineRow $type="remove">{t('hero.preview.audit.diffOld')}</DiffLineRow>
              <DiffLineRow $type="add">{t('hero.preview.audit.diffNew')}</DiffLineRow>
            </DiffBlock>

            <ConflictPanel>
              <ConflictHeading>{t('hero.preview.audit.alertTitle')}</ConflictHeading>
              <ConflictBody>{t('hero.preview.audit.alertBody')}</ConflictBody>
            </ConflictPanel>

            <ActionPreviewRow>
              <MockButton>{t('hero.preview.audit.actionLeft')}</MockButton>
              <MockButton $primary>{t('hero.preview.audit.actionRight')}</MockButton>
            </ActionPreviewRow>
          </WindowBody>
        )}

        {activeTab === 'curation' && (
          <WindowBody>
            <CompareColumns>
              <CompareCard $tone="old">
                <CompareBadge $tone="old">{t('hero.preview.curation.oldLabel')}</CompareBadge>
                <CompareFile>{t('hero.preview.curation.oldTitle')}</CompareFile>
                <CompareText>{t('hero.preview.curation.oldVal')}</CompareText>
              </CompareCard>
              <CompareCard $tone="new">
                <CompareBadge $tone="new">{t('hero.preview.curation.newLabel')}</CompareBadge>
                <CompareFile>{t('hero.preview.curation.newTitle')}</CompareFile>
                <CompareText>{t('hero.preview.curation.newVal')}</CompareText>
              </CompareCard>
            </CompareColumns>

            <ConflictPanel>
              <ConflictBody style={{ color: '#fdb022' }}>{t('hero.preview.curation.note')}</ConflictBody>
            </ConflictPanel>

            <ActionPreviewRow>
              <MockButton $primary>{t('hero.preview.curation.btnApprove')}</MockButton>
              <MockButton>{t('hero.preview.curation.btnReject')}</MockButton>
            </ActionPreviewRow>
          </WindowBody>
        )}

        <WindowFooter>
          <FooterDot aria-hidden="true" />
          <span>{t(`hero.preview.${activeTab}.footer`)}</span>
        </WindowFooter>
      </WindowFrame>
    </PreviewShell>
  )
}
