import styled, { css } from 'styled-components'

/* HERO DASHBOARD MOCKUP (Right side of Hero 2-col grid) */
export const DashboardFrame = styled.div`
  position: relative;
  width: 100%;
  border-radius: 8px;
  background-color: var(--surface);
  border: 1px solid var(--border);
  box-shadow:
    0 24px 60px -12px rgba(0, 0, 0, 0.7),
    0 0 0 1px rgba(127, 86, 217, 0.14);
  overflow: hidden;
`

export const DashboardTopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 14px;
  background-color: var(--rail);
  border-bottom: 1px solid var(--border);
`

export const TrafficDots = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`

export const Dot = styled.span<{ $color: string }>`
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background-color: ${({ $color }) => $color};
`

export const TopBarTitle = styled.span`
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 11.5px;
  color: var(--foreground-muted);
`

export const LivePill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px;
  border-radius: 200px;
  background-color: var(--success-soft);
  border: 1px solid var(--success-border);
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 10.5px;
  font-weight: 600;
  color: #32d583;
`

export const LiveDot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #12b76a;
`

export const DashboardBody = styled.div`
  display: grid;
  grid-template-columns: 185px 1fr;
  min-height: 390px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

export const DashboardSidebar = styled.aside`
  background-color: var(--rail);
  border-right: 1px solid var(--border);
  padding: 14px 12px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  @media (max-width: 640px) {
    display: none;
  }
`

export const SideLabel = styled.div`
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--foreground-subtle);
  margin-bottom: 6px;
`

export const WorkspaceItem = styled.button<{ $active?: boolean }>`
  cursor: pointer;
  width: 100%;
  text-align: left;
  border: 1px solid ${({ $active }) => ($active ? 'var(--brand-border)' : 'transparent')};
  background-color: ${({ $active }) => ($active ? 'var(--brand-soft)' : 'transparent')};
  color: ${({ $active }) => ($active ? 'var(--foreground)' : 'var(--foreground-muted)')};
  font-size: 12px;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  padding: 7px 9px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  gap: 7px;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${({ $active }) => ($active ? 'var(--brand-soft)' : 'var(--surface-hover)')};
  }
`

export const SourceItem = styled.div`
  padding: 6px 8px;
  border-radius: 6px;
  background-color: var(--surface);
  border: 1px solid var(--border-soft);
  margin-bottom: 5px;
`

export const SourceName = styled.div`
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 11px;
  font-weight: 600;
  color: var(--foreground);
`

export const SourceMeta = styled.div`
  font-size: 10px;
  color: var(--foreground-muted);
  margin-top: 2px;
`

export const DashboardMain = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: radial-gradient(circle at top right, rgba(127, 86, 217, 0.1), transparent 55%), var(--surface);
`

export const QueryBox = styled.div`
  padding: 12px 13px;
  border-radius: 6px;
  background-color: var(--surface-raised);
  border: 1px solid var(--brand-border);
`

export const QueryHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
`

export const QueryEyebrow = styled.span`
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--brand-light);
`

export const QueryLatency = styled.span`
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 10px;
  color: #32d583;
`

export const QueryPrompt = styled.div`
  font-size: 13px;
  font-weight: 500;
  color: var(--foreground);
  line-height: 1.45;
`

export const HitCard = styled.div`
  padding: 10px 12px;
  border-radius: 6px;
  background-color: var(--surface-raised);
  border: 1px solid var(--border);
`

export const HitHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
`

export const HitFile = styled.span`
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 11px;
  font-weight: 600;
  color: var(--foreground);
`

export const HitScore = styled.span`
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 10px;
  font-weight: 600;
  color: var(--brand-light);
  background: var(--brand-soft);
  padding: 2px 7px;
  border-radius: 200px;
`

export const HitSnippet = styled.p`
  font-size: 11.5px;
  line-height: 1.45;
  color: var(--foreground-muted);
`

export const CurationBar = styled.div`
  margin-top: auto;
  padding: 10px 12px;
  border-radius: 6px;
  background: linear-gradient(90deg, rgba(127, 86, 217, 0.14), rgba(19, 23, 34, 0.95));
  border: 1px solid var(--brand-border);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`

export const CurationCopy = styled.div`
  flex: 1;
  min-width: 170px;
`

export const CurationBadge = styled.div`
  font-size: 10.5px;
  font-weight: 700;
  color: #fdb022;
  margin-bottom: 2px;
`

export const CurationText = styled.div`
  font-size: 11.5px;
  color: var(--foreground-muted);
  line-height: 1.35;
`

export const CurationActionBtn = styled.button<{ $approved: boolean }>`
  cursor: pointer;
  border: none;
  border-radius: 200px;
  padding: 6px 12px;
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
  background-color: ${({ $approved }) => ($approved ? 'var(--success)' : 'var(--brand)')};
  color: #ffffff;
  transition: background-color 0.18s ease;

  &:hover {
    background-color: ${({ $approved }) => ($approved ? '#0fa960' : 'var(--brand-hover)')};
  }
`

/* HORIZONTAL SHOWCASE APP SHOT (Right half of .app-card.horizontal) */
export const AppShotWrapper = styled.div`
  position: relative;
  height: 440px;
  padding: 36px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  background-color: var(--rail);

  @media (max-width: 991px) {
    height: auto;
    min-height: 320px;
    padding: 24px;
  }

  @media (max-width: 640px) {
    min-height: auto;
    padding: 16px;
  }
`

export const GraphicCanvas = styled.div<{ $variant: 'rag' | 'audit' | 'curation' }>`
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;

  ${({ $variant }) =>
    $variant === 'rag' &&
    css`
      background: radial-gradient(circle at 18% 20%, rgba(182, 146, 246, 0.55), transparent 45%),
        radial-gradient(circle at 82% 85%, rgba(97, 114, 243, 0.55), transparent 50%),
        linear-gradient(135deg, #7f56d9 0%, #5b3ec8 48%, #221b4f 100%);
    `}

  ${({ $variant }) =>
    $variant === 'audit' &&
    css`
      background: radial-gradient(circle at 80% 18%, rgba(247, 144, 9, 0.35), transparent 42%),
        radial-gradient(circle at 20% 80%, rgba(127, 86, 217, 0.65), transparent 55%),
        linear-gradient(135deg, #4b2d96 0%, #6172f3 55%, #1d2244 100%);
    `}

  ${({ $variant }) =>
    $variant === 'curation' &&
    css`
      background: radial-gradient(circle at 24% 25%, rgba(18, 183, 106, 0.35), transparent 45%),
        radial-gradient(circle at 75% 75%, rgba(127, 86, 217, 0.65), transparent 55%),
        linear-gradient(135deg, #351d70 0%, #7f56d9 52%, #29387a 100%);
    `}
`

export const GraphicTextureSvg = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.22;
  mix-blend-mode: overlay;
`

export const OffsetWindowCard = styled.div`
  position: relative;
  z-index: 1;
  width: 112%;
  max-width: none;
  margin-top: 28px;
  margin-left: 16px;
  border-radius: 6px;
  background-color: var(--surface);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow:
    -20px 24px 44px rgba(0, 0, 0, 0.55),
    0 2px 10px rgba(0, 0, 0, 0.35);
  overflow: hidden;

  @media (max-width: 991px) {
    width: 100%;
    margin-top: 0;
    margin-left: 0;
  }
`

export const ShotHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 11px 14px;
  background-color: var(--rail);
  border-bottom: 1px solid var(--border);
`

export const ShotTitle = styled.span`
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 11.5px;
  font-weight: 600;
  color: var(--foreground);
`

export const ShotBadge = styled.span<{ $tone: 'brand' | 'danger' | 'success' }>`
  padding: 3px 9px;
  border-radius: 200px;
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 10.5px;
  font-weight: 600;
  ${({ $tone }) =>
    $tone === 'danger'
      ? css`
          background: var(--danger-soft);
          border: 1px solid var(--danger-border);
          color: #f97066;
        `
      : $tone === 'success'
        ? css`
            background: var(--success-soft);
            border: 1px solid var(--success-border);
            color: #32d583;
          `
        : css`
            background: var(--brand-soft);
            border: 1px solid var(--brand-border);
            color: var(--brand-light);
          `}
`

export const ShotBody = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`

export const ShotRow = styled.div<{ $muted?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 6px;
  background-color: var(--surface-raised);
  border: 1px solid var(--border);
  opacity: ${({ $muted }) => ($muted ? 0.52 : 1)};

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
`

export const ShotRowTitle = styled.span`
  font-size: 12.5px;
  font-weight: 600;
  color: var(--foreground);
`

export const ShotRowTag = styled.span<{ $tone: 'hit' | 'miss' }>`
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 10.5px;
  font-weight: 600;
  color: ${({ $tone }) => ($tone === 'hit' ? '#32d583' : '#f97066')};
`

export const DiffLine = styled.div<{ $type: 'remove' | 'add' }>`
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 12px;
  font-weight: 600;
  padding: 9px 12px;
  border-radius: 6px;
  background-color: ${({ $type }) => ($type === 'remove' ? 'var(--danger-soft)' : 'var(--success-soft)')};
  border: 1px solid ${({ $type }) => ($type === 'remove' ? 'var(--danger-border)' : 'var(--success-border)')};
  color: ${({ $type }) => ($type === 'remove' ? '#f97066' : '#32d583')};
`

export const AlertBox = styled.div`
  padding: 12px;
  border-radius: 6px;
  background-color: rgba(247, 144, 9, 0.09);
  border: 1px solid var(--warning-border);
`

export const AlertTitle = styled.div`
  font-size: 12.5px;
  font-weight: 700;
  color: #fdb022;
  margin-bottom: 4px;
`

export const AlertText = styled.div`
  font-size: 12px;
  color: var(--foreground-muted);
  line-height: 1.45;
`

export const CurationCompareGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`

export const CompareBox = styled.div<{ $tone: 'old' | 'new' }>`
  padding: 12px;
  border-radius: 6px;
  background-color: var(--surface-raised);
  border: 1px solid ${({ $tone }) => ($tone === 'old' ? 'var(--danger-border)' : 'var(--success-border)')};
`

export const CompareLabel = styled.div<{ $tone: 'old' | 'new' }>`
  font-size: 10.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: ${({ $tone }) => ($tone === 'old' ? '#f97066' : '#32d583')};
  margin-bottom: 6px;
`

export const CompareVal = styled.div`
  font-size: 13px;
  font-weight: 600;
  color: var(--foreground);
`

export const ShotFooterBar = styled.div`
  padding: 9px 12px;
  border-radius: 6px;
  background-color: var(--rail);
  border: 1px solid var(--border);
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 11px;
  color: var(--foreground-muted);
`

export const ShotFakeBtn = styled.div`
  text-align: center;
  padding: 9px 14px;
  border-radius: 6px;
  background-color: var(--brand);
  color: #ffffff;
  font-size: 12px;
  font-weight: 600;
`
