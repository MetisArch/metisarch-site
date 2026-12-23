import styled, { css } from 'styled-components'

export const DocsPageRoot = styled.div`
  position: relative;
  overflow-x: clip;
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.foreground};
`

export const DocsAmbientLayer = styled.div`
  pointer-events: none;
  position: absolute;
  inset: 0 0 auto 0;
  height: 460px;
  overflow: hidden;
  z-index: 0;
`

export const DocsGridMesh = styled.div`
  position: absolute;
  inset: 0;
  background-image: linear-gradient(to right, rgba(28, 34, 49, 0.4) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(28, 34, 49, 0.4) 1px, transparent 1px);
  background-size: 56px 56px;
  -webkit-mask-image: radial-gradient(ellipse 75% 65% at 50% 10%, #000 22%, transparent 80%);
  mask-image: radial-gradient(ellipse 75% 65% at 50% 10%, #000 22%, transparent 80%);
`

export const DocsRadialGlow = styled.div`
  position: absolute;
  top: -120px;
  left: 50%;
  transform: translateX(-50%);
  width: 760px;
  height: 360px;
  border-radius: 9999px;
  background: radial-gradient(circle, rgba(127, 86, 217, 0.14) 0%, rgba(97, 114, 243, 0.05) 45%, transparent 74%);
  filter: blur(32px);
`

export const DocsShell = styled.main`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  padding: 116px 24px 96px;

  @media (max-width: 768px) {
    padding: 96px 16px 72px;
  }
`

export const DocsHero = styled.header`
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  padding-bottom: 36px;
  margin-bottom: 44px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
`

export const DocsBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.brandSoft};
  border: 1px solid var(--brand-border);
  color: var(--brand-light);
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
`

export const DocsTitle = styled.h1`
  margin: 0;
  font-family: ${({ theme }) => theme.fontFamily.cal};
  font-size: clamp(28px, 3.6vw, 42px);
  line-height: 1.12;
  letter-spacing: -0.024em;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.foreground};
`

export const DocsLead = styled.p`
  margin: 0;
  max-width: 660px;
  font-size: 16px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.foregroundMuted};
`

export const QuickLinksRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 6px;
`

export const QuickLinkChip = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border-radius: 999px;
  background: var(--surface-raised);
  border: 1px solid var(--border);
  color: var(--foreground-muted);
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  transition:
    border-color 0.16s ease,
    color 0.16s ease,
    background-color 0.16s ease;

  &:hover {
    border-color: var(--brand-border);
    color: var(--foreground);
    background: var(--surface-hover);
  }
`

export const DocsGrid = styled.div`
  display: grid;
  grid-template-columns: 248px minmax(0, 1fr);
  gap: 44px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 28px;
  }
`

export const DocsSidebar = styled.nav`
  position: sticky;
  top: 96px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;

  @media (max-width: 900px) {
    position: static;
  }
`

export const SidebarHeading = styled.span`
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.colors.foregroundSubtle};
  padding: 4px 10px 8px;
`

export const SidebarLink = styled.a<{ $active?: boolean }>`
  display: block;
  padding: 8px 10px;
  border-radius: 8px;
  font-size: 13.5px;
  line-height: 1.35;
  text-decoration: none;
  border-left: 2px solid transparent;
  transition:
    background-color 0.15s ease,
    color 0.15s ease,
    border-color 0.15s ease;

  ${({ $active }) =>
    $active
      ? css`
          background: var(--brand-soft);
          border-left-color: var(--brand);
          color: var(--brand-light);
          font-weight: 600;
        `
      : css`
          color: var(--foreground-muted);

          &:hover {
            background: var(--surface-hover);
            color: var(--foreground);
          }
        `}
`

export const DocsContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
`

export const DocsSection = styled.section`
  scroll-margin-top: 96px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 14px;
  padding: 32px;

  @media (max-width: 640px) {
    padding: 22px 18px;
  }
`

export const SectionTag = styled.span`
  display: inline-block;
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--brand-light);
  margin-bottom: 10px;
`

export const SectionHeading = styled.h2`
  margin: 0 0 14px;
  font-family: ${({ theme }) => theme.fontFamily.cal};
  font-size: 24px;
  line-height: 1.25;
  letter-spacing: -0.015em;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.foreground};
`

export const SectionParagraph = styled.p`
  margin: 0 0 14px;
  font-size: 15px;
  line-height: 1.65;
  color: ${({ theme }) => theme.colors.foregroundMuted};

  &:last-child {
    margin-bottom: 0;
  }
`

export const StepList = styled.ol`
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
  counter-reset: doc-step;
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 14.5px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.foregroundMuted};

  li {
    counter-increment: doc-step;
    display: flex;
    align-items: flex-start;
    gap: 12px;
  }

  li::before {
    content: counter(doc-step);
    width: 24px;
    height: 24px;
    border-radius: 50%;
    flex-shrink: 0;
    margin-top: 1px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--brand-soft);
    border: 1px solid var(--brand-border);
    color: var(--brand-light);
    font-family: ${({ theme }) => theme.fontFamily.mono};
    font-size: 11.5px;
    font-weight: 700;
  }

  strong {
    color: ${({ theme }) => theme.colors.foreground};
  }
`

export const BulletList = styled.ul`
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 14.5px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.foregroundMuted};

  li {
    display: flex;
    align-items: flex-start;
    gap: 10px;
  }

  li::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--brand-light);
    flex-shrink: 0;
    margin-top: 9px;
  }

  strong {
    color: ${({ theme }) => theme.colors.foreground};
  }
`

export const CodeBlockWrap = styled.div`
  margin: 16px 0 0;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.rail};
  overflow: hidden;
`

export const CodeBlockHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 14px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background: rgba(255, 255, 255, 0.02);
`

export const CodeBlockLabel = styled.span`
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 11px;
  font-weight: 600;
  color: var(--foreground-subtle);
  text-transform: uppercase;
  letter-spacing: 0.06em;
`

export const CopyCodeBtn = styled.button<{ $copied?: boolean }>`
  cursor: pointer;
  border: 1px solid ${({ $copied }) => ($copied ? 'var(--success-border)' : 'var(--border)')};
  background: ${({ $copied }) => ($copied ? 'var(--success-soft)' : 'transparent')};
  color: ${({ $copied }) => ($copied ? '#32d583' : 'var(--foreground-muted)')};
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 11px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 6px;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;

  &:hover {
    color: ${({ $copied }) => ($copied ? '#32d583' : 'var(--foreground)')};
    border-color: ${({ $copied }) => ($copied ? 'var(--success-border)' : 'var(--brand-border)')};
  }
`

export const CodeSnippet = styled.pre`
  margin: 0;
  padding: 16px;
  color: ${({ theme }) => theme.colors.foreground};
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 12.5px;
  line-height: 1.6;
  overflow-x: auto;
`

export const CalloutBox = styled.div`
  margin-top: 18px;
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid var(--brand-border);
  background: var(--brand-soft);
  font-size: 14px;
  line-height: 1.55;
  color: ${({ theme }) => theme.colors.foreground};
`

export const DetailCardsGrid = styled.div`
  margin-top: 18px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`

export const DetailMiniCard = styled.div`
  padding: 16px 18px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.background};
  display: flex;
  flex-direction: column;
  gap: 6px;
`

export const DetailMiniTitle = styled.h3`
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.foreground};
`

export const DetailMiniBody = styled.p`
  margin: 0;
  font-size: 13.5px;
  line-height: 1.55;
  color: ${({ theme }) => theme.colors.foregroundMuted};
`

export const SubsectionTitle = styled.h3`
  margin: 22px 0 8px;
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.foreground};
`

export const DocsFooterCard = styled.div`
  margin-top: 48px;
  padding: 36px 28px;
  border-radius: 14px;
  border: 1px solid var(--brand-border);
  background: radial-gradient(ellipse 70% 80% at 50% 0%, rgba(127, 86, 217, 0.16), transparent 72%), var(--surface);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px;

  @media (max-width: 640px) {
    padding: 28px 20px;
  }
`

export const DocsFooterText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-width: 520px;
`

export const DocsFooterTitle = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.fontFamily.cal};
  font-size: 22px;
  font-weight: 600;
  color: var(--foreground);
`

export const DocsFooterSub = styled.p`
  margin: 0;
  font-size: 14.5px;
  line-height: 1.55;
  color: var(--foreground-muted);
`

export const DocsFooterActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
`
