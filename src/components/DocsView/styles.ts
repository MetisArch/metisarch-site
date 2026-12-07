import styled, { keyframes } from 'styled-components'

const docsMeshDrift = keyframes`
  0% {
    background-position: 0 0, 0 0, 0 0;
  }
  50% {
    background-position: 24px 18px, 24px 18px, 24px 18px;
  }
  100% {
    background-position: 0 0, 0 0, 0 0;
  }
`

const docsGlowPulse = keyframes`
  0%,
  100% {
    opacity: 0.75;
    transform: translate3d(0, 0, 0) scale(1);
  }
  50% {
    opacity: 1;
    transform: translate3d(-18px, 10px, 0) scale(1.06);
  }
`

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
  height: 540px;
  overflow: hidden;
  z-index: 0;
`

export const DocsGridMesh = styled.div`
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(rgba(127, 86, 217, 0.34) 1.15px, transparent 1.15px),
    linear-gradient(135deg, rgba(28, 34, 49, 0.44) 1px, transparent 1px),
    linear-gradient(45deg, rgba(28, 34, 49, 0.32) 1px, transparent 1px);
  background-size:
    36px 36px,
    48px 48px,
    48px 48px;
  -webkit-mask-image: radial-gradient(ellipse 82% 68% at 68% 18%, #000 22%, transparent 80%);
  mask-image: radial-gradient(ellipse 82% 68% at 68% 18%, #000 22%, transparent 80%);
  animation: ${docsMeshDrift} 24s ease-in-out infinite;
`

export const DocsRadialGlow = styled.div`
  position: absolute;
  top: -110px;
  right: 8%;
  width: 680px;
  height: 380px;
  border-radius: 9999px;
  background: radial-gradient(circle, rgba(127, 86, 217, 0.16) 0%, rgba(97, 114, 243, 0.07) 45%, transparent 74%);
  filter: blur(32px);
  animation: ${docsGlowPulse} 12s ease-in-out infinite;
`

export const DocsShell = styled.main`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1180px;
  margin: 73px auto 0 auto;
  padding: 48px 24px 96px;

  @media (max-width: 768px) {
    padding: 32px 16px 72px;
  }
`

export const DocsHero = styled.header`
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  padding-bottom: 32px;
  margin-bottom: 40px;
`

export const DocsBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.brandSoft};
  color: ${({ theme }) => theme.colors.brand};
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  margin-bottom: 16px;
`

export const DocsTitle = styled.h1`
  margin: 0 0 12px;
  font-family: ${({ theme }) => theme.fontFamily.cal};
  font-size: clamp(2rem, 4vw, 3rem);
  line-height: 1.1;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.foreground};
`

export const DocsLead = styled.p`
  margin: 0;
  max-width: 720px;
  font-size: 16px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.foregroundMuted};
`

export const DocsGrid = styled.div`
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: 40px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 28px;
  }
`

export const DocsSidebar = styled.nav`
  position: sticky;
  top: 88px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;

  @media (max-width: 900px) {
    position: static;
  }
`

export const SidebarHeading = styled.span`
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.colors.foregroundSubtle};
  padding: 4px 8px 6px;
`

export const SidebarLink = styled.a`
  display: block;
  padding: 7px 10px;
  border-radius: 8px;
  font-size: 13.5px;
  color: ${({ theme }) => theme.colors.foregroundMuted};
  text-decoration: none;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceHover};
    color: ${({ theme }) => theme.colors.foreground};
  }
`

export const DocsContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
`

export const DocsSection = styled.section`
  scroll-margin-top: 92px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 14px;
  padding: 28px;

  @media (max-width: 640px) {
    padding: 20px;
  }
`

export const SectionTag = styled.span`
  display: inline-block;
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 11px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.brand};
  margin-bottom: 8px;
`

export const SectionHeading = styled.h2`
  margin: 0 0 12px;
  font-size: 21px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.foreground};
`

export const SectionParagraph = styled.p`
  margin: 0 0 14px;
  font-size: 14.5px;
  line-height: 1.65;
  color: ${({ theme }) => theme.colors.foregroundMuted};

  &:last-child {
    margin-bottom: 0;
  }
`

export const StepList = styled.ol`
  margin: 12px 0 0;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 14.5px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.foregroundMuted};

  strong {
    color: ${({ theme }) => theme.colors.foreground};
  }
`

export const BulletList = styled.ul`
  margin: 12px 0 0;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14.5px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.foregroundMuted};

  strong {
    color: ${({ theme }) => theme.colors.foreground};
  }
`

export const CodeSnippet = styled.pre`
  margin: 14px 0 0;
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.rail};
  color: ${({ theme }) => theme.colors.foreground};
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 12.5px;
  line-height: 1.55;
  overflow-x: auto;
`

export const CalloutBox = styled.div`
  margin-top: 16px;
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.colors.brand};
  background: ${({ theme }) => theme.colors.brandSoft};
  font-size: 13.5px;
  line-height: 1.55;
  color: ${({ theme }) => theme.colors.foreground};
`

export const DetailCardsGrid = styled.div`
  margin-top: 16px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`

export const DetailMiniCard = styled.div`
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.background};
  display: flex;
  flex-direction: column;
  gap: 6px;
`

export const DetailMiniTitle = styled.h3`
  margin: 0;
  font-size: 13.5px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.foreground};
  font-family: ${({ theme }) => theme.fontFamily.mono};
`

export const DetailMiniBody = styled.p`
  margin: 0;
  font-size: 13px;
  line-height: 1.55;
  color: ${({ theme }) => theme.colors.foregroundMuted};
`

export const SubsectionTitle = styled.h3`
  margin: 18px 0 8px;
  font-size: 15px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.foreground};
`
