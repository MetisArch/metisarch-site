import styled, { css } from 'styled-components'

/* HORIZONTAL SHOWCASE APP SHOT (Right half of .app-card.horizontal) — Refined Dark Obsidian */
export const AppShotWrapper = styled.div`
  position: relative;
  min-height: 360px;
  padding: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background-color: #0b0d13;
  border-left: 1px solid var(--border);

  @media (max-width: 991px) {
    min-height: auto;
    padding: 20px;
    border-left: none;
    border-top: 1px solid var(--border);
  }

  @media (max-width: 640px) {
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
      background: radial-gradient(circle at 82% 18%, rgba(127, 86, 217, 0.22), transparent 52%),
        radial-gradient(circle at 12% 88%, rgba(97, 114, 243, 0.12), transparent 52%), #0b0d13;
    `}

  ${({ $variant }) =>
    $variant === 'audit' &&
    css`
      background: radial-gradient(circle at 82% 18%, rgba(247, 144, 9, 0.16), transparent 50%),
        radial-gradient(circle at 16% 85%, rgba(127, 86, 217, 0.16), transparent 52%), #0b0d13;
    `}

  ${({ $variant }) =>
    $variant === 'curation' &&
    css`
      background: radial-gradient(circle at 82% 20%, rgba(18, 183, 106, 0.14), transparent 50%),
        radial-gradient(circle at 16% 84%, rgba(127, 86, 217, 0.18), transparent 52%), #0b0d13;
    `}
`

export const GraphicTextureSvg = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.08;
`

export const OffsetWindowCard = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  border-radius: 10px;
  background-color: var(--surface);
  border: 1px solid rgba(255, 255, 255, 0.09);
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.45);
  overflow: hidden;
`

export const ShotHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 14px;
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

export const QueryBox = styled.div`
  padding: 12px 13px;
  border-radius: 6px;
  background-color: var(--surface-raised);
  border: 1px solid var(--brand-border);
`

export const QueryPrompt = styled.div`
  font-size: 13.5px;
  font-weight: 500;
  color: var(--foreground);
  line-height: 1.45;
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
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 12px;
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
  padding: 10px 12px;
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
  font-size: 12.5px;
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
  line-height: 1.45;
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
  padding: 10px 14px;
  border-radius: 6px;
  background-color: var(--brand);
  color: #ffffff;
  font-size: 12.5px;
  font-weight: 600;
`
