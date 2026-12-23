import styled, { css } from 'styled-components'

export const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--background);
  color: var(--foreground);
`

export const Main = styled.main`
  flex: 1;
`

/* SHARED SECTION & CONTAINER SYSTEM */
export const Section = styled.section<{ $bg?: 'base' | 'neutral' | 'gradient' | 'footer' }>`
  padding-top: var(--section-padding);
  padding-bottom: var(--section-padding);
  scroll-margin-top: var(--navbar-height);
  ${({ $bg }) =>
    $bg === 'gradient'
      ? css`
          background-image: linear-gradient(180deg, var(--background), var(--surface));
        `
      : $bg === 'neutral'
        ? css`
            background-color: var(--surface);
          `
        : $bg === 'footer'
          ? css`
              background-color: var(--rail);
              border-top: 1px solid var(--border);
            `
          : css`
              background-color: var(--background);
            `}
`

export const Container = styled.div`
  width: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  flex-direction: column;

  @media (max-width: 767px) {
    padding: 0 16px;
  }
`

export const ContentM = styled.div<{ $center?: boolean }>`
  width: 100%;
  max-width: var(--content-m);
  ${({ $center }) =>
    $center &&
    css`
      margin: 0 auto;
    `}
`

export const ContentL = styled.div<{ $center?: boolean }>`
  width: 100%;
  max-width: var(--content-l);
  ${({ $center }) =>
    $center &&
    css`
      margin: 0 auto;
    `}
`

export const ContentXL = styled.div<{ $center?: boolean }>`
  width: 100%;
  max-width: var(--content-xl);
  ${({ $center }) =>
    $center &&
    css`
      margin: 0 auto;
    `}
`

export const VerticalSection = styled.div<{ $gap?: 'sm' | 'md' | 'lg'; $alignCenter?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${({ $gap }) => ($gap === 'sm' ? '40px' : $gap === 'lg' ? '72px' : '56px')};
  align-items: ${({ $alignCenter }) => ($alignCenter ? 'center' : 'stretch')};

  @media (max-width: 991px) {
    gap: ${({ $gap }) => ($gap === 'sm' ? '28px' : $gap === 'lg' ? '48px' : '40px')};
  }
`

export const VerticalContent = styled.div<{ $align?: 'left' | 'center'; $gap?: number }>`
  display: flex;
  flex-direction: column;
  gap: ${({ $gap }) => $gap ?? 20}px;
  align-items: ${({ $align }) => ($align === 'center' ? 'center' : 'flex-start')};
  text-align: ${({ $align }) => ($align === 'center' ? 'center' : 'left')};
`

/* TYPOGRAPHY */
export const Eyebrow = styled.span`
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--brand-light);
`

export const HeroTitle = styled.h1`
  font-family: ${({ theme }) => theme.fontFamily.cal};
  font-size: clamp(32px, 4vw, 50px);
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -0.025em;
  color: var(--foreground);
  max-width: 720px;
`

export const HeadingH2 = styled.h2`
  font-family: ${({ theme }) => theme.fontFamily.cal};
  font-size: 44px;
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -0.022em;
  color: var(--foreground);

  @media (max-width: 991px) {
    font-size: 32px;
    line-height: 1.15;
  }

  @media (max-width: 640px) {
    font-size: 27px;
    line-height: 1.18;
  }
`

export const MutedSpan = styled.span`
  color: var(--foreground-muted);
`

export const HeadingH5 = styled.h3`
  font-family: ${({ theme }) => theme.fontFamily.cal};
  font-size: 24px;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.015em;
  color: var(--foreground);

  @media (max-width: 640px) {
    font-size: 21px;
  }
`

export const BodyText = styled.p`
  font-size: 16px;
  line-height: 1.62;
  color: var(--foreground-muted);

  @media (max-width: 640px) {
    font-size: 15px;
    line-height: 1.56;
  }
`

export const SmallText = styled.span`
  font-size: 13.5px;
  line-height: 1.45;
  color: var(--foreground-muted);
`

/* 1. HERO WITH INTERACTIVE PRODUCT PREVIEW */
export const HeroSection = styled(Section)`
  position: relative;
  padding-top: 112px;
  padding-bottom: 104px;

  @media (max-width: 991px) {
    padding-top: 84px;
    padding-bottom: 76px;
  }

  @media (max-width: 640px) {
    padding-top: 56px;
    padding-bottom: 60px;
  }
`

export const HeroAmbientLayer = styled.div`
  pointer-events: none;
  position: absolute;
  inset: 0;
  overflow: hidden;
  z-index: 0;
`

export const HeroGridMesh = styled.div`
  position: absolute;
  inset: 0;
  background-image: linear-gradient(to right, rgba(28, 34, 49, 0.42) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(28, 34, 49, 0.42) 1px, transparent 1px);
  background-size: 56px 56px;
  -webkit-mask-image: radial-gradient(ellipse 75% 60% at 50% 34%, #000 28%, transparent 82%);
  mask-image: radial-gradient(ellipse 75% 60% at 50% 34%, #000 28%, transparent 82%);
`

export const HeroRadialGlow = styled.div`
  position: absolute;
  top: -120px;
  left: 50%;
  transform: translateX(-50%);
  width: 820px;
  height: 460px;
  border-radius: 9999px;
  background: radial-gradient(circle, rgba(127, 86, 217, 0.18) 0%, rgba(97, 114, 243, 0.06) 45%, transparent 72%);
  filter: blur(32px);
`

export const HeroCenterWrap = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
`

export const HeroBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  background-color: var(--brand-soft);
  border: 1px solid var(--brand-border);
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 12px;
  font-weight: 600;
  color: var(--brand-light);
`

export const PartnerDot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--brand);
`

export const HeroCtaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 100%;
  margin-top: 8px;
`

export const TrustLine = styled.p`
  font-size: 13.5px;
  color: var(--foreground-subtle);
  text-align: center;
`

/* 2. BENTO GRIDS (3-col & 2-col) */
export const BentoThirds = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  width: 100%;

  @media (max-width: 991px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

export const SecurityGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  width: 100%;

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
  }
`

export const IconCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  padding: 24px;
  border-radius: var(--radius-default);
  background-color: var(--surface-raised);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-sm);
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;

  &:hover {
    border-color: var(--brand-border);
    background-color: var(--surface-hover);
  }
`

export const IconCardBadge = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 8px;
  background-color: var(--brand-soft);
  border: 1px solid var(--brand-border);
  color: var(--brand-light);
  display: inline-flex;
  align-items: center;
  justify-content: center;
`

export const IconCardBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`

export const IconCardTitle = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: var(--foreground);
`

export const IconCardDesc = styled.p`
  font-size: 14.5px;
  line-height: 1.55;
  color: var(--foreground-muted);
`

/* 3. SHOWCASE HORIZONTAL APP CARDS */
export const VerticalBento = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
`

export const AppCardHorizontal = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.08fr;
  border-radius: 12px;
  background-color: var(--surface-raised);
  border: 1px solid var(--border);
  overflow: hidden;
  box-shadow: var(--shadow-sm);

  @media (max-width: 991px) {
    grid-template-columns: 1fr;
  }
`

export const AppCardBody = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  gap: 28px;
  padding: 34px;

  @media (max-width: 767px) {
    padding: 24px;
    gap: 20px;
  }
`

export const StepTag = styled.span`
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 11.5px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--brand-light);
`

export const BulletList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 10px;
`

export const BulletItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 15px;
  line-height: 1.5;
  color: var(--foreground-muted);
`

export const BulletCheck = styled.span`
  color: var(--brand-light);
  font-weight: 700;
  flex-shrink: 0;
`

/* 4. PRICING BENTO & GRADIENT FRAME */
export const BentoHalves = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  width: 100%;

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
  }
`

export const GradientCardWrap = styled.div`
  border-radius: 10px;
  padding: 1px;
  background: linear-gradient(135deg, #7f56d9 0%, #6172f3 55%, rgba(127, 86, 217, 0.35) 100%);
  display: flex;
  flex-direction: column;
`

export const PricingCard = styled.div<{ $inner?: boolean }>`
  flex: 1;
  height: 100%;
  border-radius: ${({ $inner }) => ($inner ? '9px' : '10px')};
  background-color: var(--surface-raised);
  border: ${({ $inner }) => ($inner ? 'none' : '1px solid var(--border)')};
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (max-width: 640px) {
    padding: 22px 18px;
  }
`

export const PricingHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`

export const PlanBadge = styled.span<{ $featured?: boolean }>`
  padding: 4px 10px;
  border-radius: 200px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  ${({ $featured }) =>
    $featured
      ? css`
          background-color: var(--brand-soft);
          border: 1px solid var(--brand-border);
          color: var(--brand-light);
        `
      : css`
          background-color: var(--surface);
          border: 1px solid var(--border);
          color: var(--foreground-muted);
        `}
`

export const PriceLine = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 8px;
`

export const PriceAmount = styled.span`
  font-family: ${({ theme }) => theme.fontFamily.cal};
  font-size: 34px;
  line-height: 1.1;
  color: var(--foreground);
`

export const FeatureList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 11px;
  margin-bottom: 8px;
`

export const FeatureListItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 9px;
  font-size: 14.5px;
  line-height: 1.5;
  color: var(--foreground-muted);
`

/* 5. FAQ ACCORDION */
export const FaqList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`

export const FaqItemCard = styled.div`
  border-radius: var(--radius-default);
  background-color: var(--surface-raised);
  border: 1px solid var(--border);
  overflow: hidden;
`

export const FaqTrigger = styled.button`
  cursor: pointer;
  width: 100%;
  border: none;
  background: transparent;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  text-align: left;
  color: var(--foreground);
  font-size: 16px;
  font-weight: 600;
  transition: background-color 0.16s ease;

  &:hover {
    background-color: var(--surface-hover);
  }

  @media (max-width: 640px) {
    padding: 16px 18px;
    font-size: 15px;
  }
`

export const FaqChevron = styled.svg<{ $open: boolean }>`
  flex-shrink: 0;
  color: var(--foreground-muted);
  transition: transform 0.2s ease;
  transform: ${({ $open }) => ($open ? 'rotate(180deg)' : 'rotate(0deg)')};
`

export const FaqAnswer = styled.div`
  padding: 0 24px 20px;
  font-size: 15px;
  line-height: 1.62;
  color: var(--foreground-muted);

  @media (max-width: 640px) {
    padding: 0 18px 16px;
    font-size: 14px;
  }
`

/* 6. CLEAN CLOSING CTA + FOOTER */
export const ClosingCtaBox = styled.div`
  width: 100%;
  border-radius: 14px;
  padding: 56px 28px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  border: 1px solid var(--brand-border);
  background: radial-gradient(ellipse 70% 80% at 50% 0%, rgba(127, 86, 217, 0.2), transparent 72%), var(--surface);

  @media (max-width: 640px) {
    padding: 40px 20px;
  }
`

export const FooterMenus = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 48px;
  width: 100%;

  @media (max-width: 991px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 32px;
  }
`

export const FooterMenuCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`

export const FooterMenuTitle = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: var(--foreground);
  margin-bottom: 4px;
`

export const FooterMenuLink = styled.a`
  font-size: 14px;
  font-weight: 500;
  color: var(--foreground-muted);
  transition: color 0.18s ease;
  width: fit-content;

  &:hover {
    color: var(--foreground);
  }
`

export const FooterMenuBtn = styled.button`
  cursor: pointer;
  border: none;
  background: transparent;
  padding: 0;
  text-align: left;
  font-size: 14px;
  font-weight: 500;
  color: var(--foreground-muted);
  transition: color 0.18s ease;
  width: fit-content;

  &:hover {
    color: var(--foreground);
  }
`

export const FooterBottom = styled.div`
  border-top: 1px solid var(--border);
  padding-top: 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`

export const FooterBottomLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`

export const FooterDisclaimer = styled.p`
  margin-top: 14px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--foreground-subtle);
  max-width: 720px;
`

/* COMPATIBILITY GRID */
export const CompatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  width: 100%;

  @media (max-width: 991px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`

export const CompatCard = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 13px 15px;
  border-radius: 8px;
  background-color: var(--surface);
  border: 1px solid var(--border);
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;

  &:hover {
    border-color: var(--brand-border);
    background-color: var(--surface-hover);
  }
`

export const CompatLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
`

export const CompatLogoWrap = styled.span`
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background-color: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border);
  color: var(--foreground);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`

export const CompatName = styled.span`
  font-size: 13.5px;
  font-weight: 600;
  color: var(--foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const CompatTag = styled.span`
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 10.5px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 999px;
  background-color: var(--brand-soft);
  border: 1px solid var(--brand-border);
  color: var(--brand-light);
  white-space: nowrap;
`

/* COMPARISON TABLE */
export const CompareTableWrap = styled.div`
  width: 100%;
  overflow-x: auto;
  border-radius: 10px;
  border: 1px solid var(--border);
  background-color: var(--surface-raised);
`

export const CompareTable = styled.table`
  width: 100%;
  min-width: 640px;
  border-collapse: collapse;
  text-align: left;
  table-layout: fixed;
`

export const CompareTh = styled.th<{ $featured?: boolean; $criteria?: boolean }>`
  width: ${({ $criteria }) => ($criteria ? '22%' : '39%')};
  padding: 16px 20px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: ${({ $featured }) => ($featured ? 'var(--foreground)' : 'var(--foreground-muted)')};
  background-color: ${({ $featured }) => ($featured ? 'rgba(127, 86, 217, 0.12)' : 'var(--surface)')};
  border-bottom: 1px solid var(--border);
  box-shadow: ${({ $featured }) => ($featured ? 'inset 0 2px 0 var(--brand)' : 'none')};
`

export const CompareTd = styled.td<{ $featured?: boolean; $criteria?: boolean }>`
  padding: 15px 20px;
  font-size: 14px;
  line-height: 1.5;
  vertical-align: top;
  border-bottom: 1px solid var(--border-soft);
  color: ${({ $criteria, $featured }) =>
    $criteria ? 'var(--foreground)' : $featured ? 'var(--foreground)' : 'var(--foreground-muted)'};
  font-weight: ${({ $criteria }) => ($criteria ? 600 : 400)};
  background-color: ${({ $featured }) => ($featured ? 'rgba(127, 86, 217, 0.045)' : 'transparent')};
  white-space: ${({ $criteria }) => ($criteria ? 'nowrap' : 'normal')};

  @media (max-width: 900px) {
    white-space: normal;
  }

  tr:last-child & {
    border-bottom: none;
  }
`

export const CompareCellInner = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
`

export const CompareStatusIcon = styled.span<{ $tone: 'metis' | 'other' }>`
  width: 18px;
  height: 18px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 2px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  background-color: ${({ $tone }) => ($tone === 'metis' ? 'var(--brand-soft)' : 'rgba(255, 255, 255, 0.05)')};
  border: 1px solid ${({ $tone }) => ($tone === 'metis' ? 'var(--brand-border)' : 'var(--border)')};
  color: ${({ $tone }) => ($tone === 'metis' ? 'var(--brand-light)' : 'var(--foreground-subtle)')};
`
