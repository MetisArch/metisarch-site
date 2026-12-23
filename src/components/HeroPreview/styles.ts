import styled, { css } from 'styled-components'

export const PreviewShell = styled.div`
  width: 100%;
  max-width: 980px;
  margin: 36px auto 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
`

export const PreviewTabBar = styled.div`
  display: inline-flex;
  align-self: center;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
  padding: 5px;
  border-radius: 999px;
  background-color: rgba(19, 23, 34, 0.85);
  border: 1px solid var(--border);
  backdrop-filter: blur(10px);
`

export const PreviewTabBtn = styled.button<{ $active: boolean }>`
  cursor: pointer;
  border: 1px solid transparent;
  background: transparent;
  color: ${({ $active }) => ($active ? '#ffffff' : 'var(--foreground-muted)')};
  font-size: 13px;
  font-weight: 600;
  padding: 7px 16px;
  border-radius: 999px;
  transition:
    background-color 0.18s ease,
    border-color 0.18s ease,
    color 0.18s ease;

  ${({ $active }) =>
    $active &&
    css`
      background-color: var(--brand-soft);
      border-color: var(--brand-border);
      color: var(--brand-light);
    `}

  &:hover {
    color: var(--foreground);
  }
`

export const WindowFrame = styled.div`
  width: 100%;
  border-radius: 12px;
  background-color: #0e1118;
  border: 1px solid rgba(182, 146, 246, 0.18);
  box-shadow:
    0 28px 80px rgba(0, 0, 0, 0.65),
    0 0 0 1px rgba(255, 255, 255, 0.03),
    0 0 60px rgba(127, 86, 217, 0.1);
  overflow: hidden;
  text-align: left;
`

export const WindowTopBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 12px 16px;
  background-color: #090b10;
  border-bottom: 1px solid var(--border);
`

export const WindowTitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
`

export const TrafficDots = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;

  i {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.14);
  }
`

export const WindowAddress = styled.span`
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 12px;
  font-weight: 500;
  color: var(--foreground-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

export const WindowStatusPill = styled.span<{ $tone: 'brand' | 'danger' | 'warning' }>`
  padding: 4px 10px;
  border-radius: 999px;
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 11px;
  font-weight: 600;
  ${({ $tone }) =>
    $tone === 'danger'
      ? css`
          background: var(--danger-soft);
          border: 1px solid var(--danger-border);
          color: #f97066;
        `
      : $tone === 'warning'
        ? css`
            background: rgba(247, 144, 9, 0.12);
            border: 1px solid var(--warning-border);
            color: #fdb022;
          `
        : css`
            background: var(--success-soft);
            border: 1px solid var(--success-border);
            color: #32d583;
          `}
`

export const WindowBody = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;

  @media (max-width: 640px) {
    padding: 14px;
  }
`

export const PromptCard = styled.div`
  padding: 14px 16px;
  border-radius: 8px;
  background-color: #131722;
  border: 1px solid var(--brand-border);
  display: flex;
  flex-direction: column;
  gap: 6px;
`

export const PromptMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 11px;
  color: var(--brand-light);
`

export const PromptText = styled.div`
  font-size: 15px;
  font-weight: 600;
  color: var(--foreground);
  line-height: 1.45;
`

export const ResultGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

export const ResultCard = styled.div<{ $muted?: boolean }>`
  padding: 12px 14px;
  border-radius: 8px;
  background-color: ${({ $muted }) => ($muted ? 'rgba(19, 23, 34, 0.5)' : '#131722')};
  border: 1px solid ${({ $muted }) => ($muted ? 'var(--border-soft)' : 'var(--border)')};
  opacity: ${({ $muted }) => ($muted ? 0.55 : 1)};
  display: flex;
  flex-direction: column;
  gap: 5px;
`

export const ResultHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`

export const ResultSource = styled.span`
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 12px;
  font-weight: 600;
  color: var(--foreground);
`

export const ResultTag = styled.span<{ $tone: 'hit' | 'miss' }>`
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 10.5px;
  font-weight: 600;
  color: ${({ $tone }) => ($tone === 'hit' ? '#32d583' : '#f97066')};
`

export const ResultExcerpt = styled.p`
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--foreground-muted);
`

export const DiffBlock = styled.div`
  border-radius: 8px;
  border: 1px solid var(--border);
  background-color: #090b10;
  overflow: hidden;
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 12.5px;
`

export const DiffFileBar = styled.div`
  padding: 8px 12px;
  border-bottom: 1px solid var(--border);
  color: var(--foreground-muted);
  font-size: 11.5px;
`

export const DiffLineRow = styled.div<{ $type: 'remove' | 'add' }>`
  padding: 10px 12px;
  color: ${({ $type }) => ($type === 'remove' ? '#f97066' : '#32d583')};
  background-color: ${({ $type }) => ($type === 'remove' ? 'rgba(240, 68, 56, 0.08)' : 'rgba(18, 183, 106, 0.08)')};
`

export const ConflictPanel = styled.div`
  padding: 14px 16px;
  border-radius: 8px;
  background-color: rgba(247, 144, 9, 0.08);
  border: 1px solid var(--warning-border);
  display: flex;
  flex-direction: column;
  gap: 6px;
`

export const ConflictHeading = styled.div`
  font-size: 13.5px;
  font-weight: 700;
  color: #fdb022;
`

export const ConflictBody = styled.p`
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--foreground-muted);
`

export const ActionPreviewRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 2px;
`

export const MockButton = styled.span<{ $primary?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 14px;
  border-radius: 6px;
  font-size: 12.5px;
  font-weight: 600;
  ${({ $primary }) =>
    $primary
      ? css`
          background-color: var(--brand);
          color: #ffffff;
        `
      : css`
          background-color: #131722;
          border: 1px solid var(--border);
          color: var(--foreground-muted);
        `}
`

export const CompareColumns = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

export const CompareCard = styled.div<{ $tone: 'old' | 'new' }>`
  padding: 14px;
  border-radius: 8px;
  background-color: #131722;
  border: 1px solid ${({ $tone }) => ($tone === 'old' ? 'var(--danger-border)' : 'var(--success-border)')};
  display: flex;
  flex-direction: column;
  gap: 6px;
`

export const CompareBadge = styled.span<{ $tone: 'old' | 'new' }>`
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 10.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: ${({ $tone }) => ($tone === 'old' ? '#f97066' : '#32d583')};
`

export const CompareFile = styled.span`
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 11.5px;
  color: var(--foreground-subtle);
`

export const CompareText = styled.p`
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--foreground);
`

export const WindowFooter = styled.div`
  padding: 10px 20px;
  background-color: #090b10;
  border-top: 1px solid var(--border);
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 11.5px;
  color: var(--foreground-subtle);
  display: flex;
  align-items: center;
  gap: 8px;

  @media (max-width: 640px) {
    padding: 10px 14px;
  }
`

export const FooterDot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #32d583;
  flex-shrink: 0;
`
