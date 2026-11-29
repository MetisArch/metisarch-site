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

/* SHARED BONSAI SECTION & CONTAINER SYSTEM */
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
  gap: ${({ $gap }) => ($gap === 'sm' ? '44px' : $gap === 'lg' ? '88px' : '64px')};
  align-items: ${({ $alignCenter }) => ($alignCenter ? 'center' : 'stretch')};

  @media (max-width: 991px) {
    gap: ${({ $gap }) => ($gap === 'sm' ? '32px' : $gap === 'lg' ? '56px' : '44px')};
  }
`

export const VerticalContent = styled.div<{ $align?: 'left' | 'center'; $gap?: number }>`
  display: flex;
  flex-direction: column;
  gap: ${({ $gap }) => $gap ?? 24}px;
  align-items: ${({ $align }) => ($align === 'center' ? 'center' : 'flex-start')};
  text-align: ${({ $align }) => ($align === 'center' ? 'center' : 'left')};
`

/* TYPOGRAPHY (Metis Cal Sans + Inter at exact Bonsai scale) */
export const HeadingH1 = styled.h1`
  font-family: ${({ theme }) => theme.fontFamily.cal};
  font-size: 56px;
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.025em;
  color: var(--foreground);

  @media (max-width: 991px) {
    font-size: 40px;
    line-height: 1.12;
  }

  @media (max-width: 640px) {
    font-size: 32px;
    line-height: 1.14;
  }
`

export const HeadingH2 = styled.h2`
  font-family: ${({ theme }) => theme.fontFamily.cal};
  font-size: 48px;
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -0.022em;
  color: var(--foreground);

  @media (max-width: 991px) {
    font-size: 33px;
    line-height: 1.15;
  }

  @media (max-width: 640px) {
    font-size: 28px;
    line-height: 1.18;
  }
`

export const MutedSpan = styled.span`
  color: var(--foreground-muted);
`

export const HeadingH5 = styled.h3`
  font-family: ${({ theme }) => theme.fontFamily.cal};
  font-size: 22px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.015em;
  color: var(--foreground);

  @media (max-width: 640px) {
    font-size: 20px;
  }
`

export const BodyText = styled.p`
  font-size: 16px;
  line-height: 1.6;
  color: var(--foreground-muted);

  @media (max-width: 640px) {
    font-size: 15px;
    line-height: 1.55;
  }
`

export const SmallText = styled.span`
  font-size: 14px;
  line-height: 1.4;
  color: var(--foreground-muted);
`

/* 1. HERO CENTERED WITH GRID MESH BACKGROUND */
export const HeroSection = styled(Section)`
  position: relative;
  padding-top: 120px;
  padding-bottom: 112px;

  @media (max-width: 991px) {
    padding-top: 84px;
    padding-bottom: 80px;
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
  background-image: linear-gradient(to right, rgba(28, 34, 49, 0.48) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(28, 34, 49, 0.48) 1px, transparent 1px);
  background-size: 56px 56px;
  -webkit-mask-image: radial-gradient(ellipse 75% 65% at 50% 42%, #000 30%, transparent 82%);
  mask-image: radial-gradient(ellipse 75% 65% at 50% 42%, #000 30%, transparent 82%);
`

export const HeroRadialGlow = styled.div`
  position: absolute;
  top: -120px;
  left: 50%;
  transform: translateX(-50%);
  width: 780px;
  height: 440px;
  border-radius: 9999px;
  background: radial-gradient(circle, rgba(127, 86, 217, 0.16) 0%, rgba(97, 114, 243, 0.06) 45%, transparent 72%);
  filter: blur(28px);
`

export const HeroCenterWrap = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 780px;
  margin: 0 auto;
`

export const PartnerRow = styled.div`
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px 10px;
`

export const PartnerBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 200px;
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
  gap: 10px;
  width: 100%;
`

export const ReviewSummary = styled.div<{ $bright?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  opacity: ${({ $bright }) => ($bright ? 0.95 : 0.72)};

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 6px;
    text-align: center;
  }
`

export const StarsRow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  color: var(--brand-light);
`

/* 2. BENTO THIRDS ICON CARDS */
export const BentoThirds = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--bento-gap);
  width: 100%;

  @media (max-width: 991px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

export const IconCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
  padding: 24px;
  border-radius: var(--radius-default);
  background-color: var(--surface-raised);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-sm);
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    transform 0.2s ease;

  &:hover {
    border-color: var(--brand-border);
    background-color: var(--surface-hover);
    transform: translateY(-2px);
  }
`

export const IconCardBadge = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 6px;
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

/* 3. QUOTE SLIDER SECTION (1fr 2fr split) */
export const QuoteSliderSection = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 72px;
  align-items: center;

  @media (max-width: 991px) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
`

export const QuoteCard = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-radius: var(--radius-default);
  background-color: var(--surface);
  border: 1px solid var(--border);
  overflow: hidden;
  min-height: 360px;

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
  }
`

export const QuoteVisualPanel = styled.div`
  position: relative;
  padding: 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  background: radial-gradient(circle at 18% 18%, rgba(182, 146, 246, 0.35), transparent 52%),
    linear-gradient(145deg, #2d1b63 0%, #15192a 60%, #090a0f 100%);
  border-right: 1px solid var(--border);

  @media (max-width: 767px) {
    border-right: none;
    border-bottom: 1px solid var(--border);
    padding: 22px 18px;
  }
`

export const QuoteVisualBadge = styled.span`
  width: fit-content;
  padding: 4px 11px;
  border-radius: 200px;
  background: rgba(12, 14, 20, 0.72);
  border: 1px solid var(--brand-border);
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 11px;
  font-weight: 600;
  color: var(--brand-light);
`

export const QuoteMetricBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`

export const QuoteMetricValue = styled.div`
  font-family: ${({ theme }) => theme.fontFamily.cal};
  font-size: 36px;
  line-height: 1.1;
  color: var(--foreground);

  @media (max-width: 640px) {
    font-size: 28px;
  }
`

export const QuoteMetricSub = styled.div`
  font-size: 13px;
  color: rgba(237, 241, 247, 0.75);
`

export const QuoteSnippetCard = styled.div`
  padding: 12px 14px;
  border-radius: 6px;
  background-color: rgba(9, 10, 15, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.08);
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 11.5px;
  line-height: 1.65;
  color: var(--foreground-muted);
  word-break: break-word;
`

export const QuoteSnippetLabel = styled.div`
  color: var(--brand-light);
  font-weight: 600;
  margin-bottom: 6px;
  font-size: 10.5px;
`

export const QuoteCardBody = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 28px;
  padding: 28px;

  @media (max-width: 640px) {
    padding: 22px 18px;
    gap: 20px;
  }
`

export const QuoteText = styled.p`
  font-family: ${({ theme }) => theme.fontFamily.cal};
  font-size: 21px;
  font-weight: 600;
  line-height: 1.38;
  color: var(--foreground);

  @media (max-width: 640px) {
    font-size: 18px;
  }
`

export const QuoteCardFooter = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
`

export const SliderControls = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
`

export const SliderIconBtn = styled.button`
  cursor: pointer;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid var(--border);
  background-color: var(--surface-raised);
  color: var(--foreground);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition:
    border-color 0.16s ease,
    background-color 0.16s ease;

  &:hover {
    border-color: var(--brand-border);
    background-color: var(--surface-hover);
  }
`

/* 4. VERTICAL BENTO OF HORIZONTAL APP CARDS */
export const VerticalBento = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--bento-gap);
  width: 100%;
`

export const AppCardHorizontal = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-radius: var(--radius-default);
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
  gap: 36px;
  padding: 32px;

  @media (max-width: 767px) {
    padding: 24px;
    gap: 24px;
  }
`

export const BulletList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

export const BulletItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 16px;
  line-height: 1.5;
  color: var(--foreground-muted);
`

export const BulletCheck = styled.span`
  color: var(--brand-light);
  font-weight: 700;
  flex-shrink: 0;
`

/* 5. ECOSYSTEM LOGO BOX GRID (4x2 Square Bento) */
export const LogoBoxGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--bento-gap);
  width: 100%;

  @media (max-width: 991px) {
    grid-template-columns: repeat(2, 1fr);
    max-width: var(--content-m);
    margin: 0 auto;
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

export const LogoBox = styled.div`
  min-height: 248px;
  border-radius: var(--radius-default);
  background-color: var(--surface);
  border: 1px solid var(--border);
  padding: 22px 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  text-align: center;
  gap: 16px;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    transform 0.2s ease;

  &:hover {
    border-color: var(--brand-border);
    background-color: var(--surface-raised);
    transform: translateY(-2px);
  }

  @media (max-width: 640px) {
    min-height: auto;
    padding: 20px 18px;
    gap: 12px;
  }
`

export const LogoBoxCaption = styled.span`
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--foreground-subtle);
`

export const LogoBoxDesc = styled.p`
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--foreground-muted);
`

export const LogoBoxCenter = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
`

export const LogoBoxIcon = styled.div`
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background-color: var(--surface-raised);
  border: 1px solid var(--border);
  color: var(--brand-light);
  display: inline-flex;
  align-items: center;
  justify-content: center;
`

export const LogoBoxName = styled.div`
  font-family: ${({ theme }) => theme.fontFamily.cal};
  font-size: 18px;
  font-weight: 600;
  line-height: 1.25;
  color: var(--foreground);
`

/* 6. WORKFLOWS TEMPLATE GRID WITH GRADIENT BORDER WRAP + POPOUT CTA */
export const TemplateGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--bento-gap);
  width: 100%;

  @media (max-width: 991px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

export const GradientCardWrap = styled.div<{ $variant?: number }>`
  border-radius: var(--radius-default);
  padding: 6px;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: ${({ $variant }) =>
    $variant === 1
      ? 'linear-gradient(135deg, #6172f3 0%, #7f56d9 55%, #2b1d5a 100%)'
      : $variant === 2
        ? 'linear-gradient(135deg, #7f56d9 0%, #12b76a 95%)'
        : $variant === 3
          ? 'linear-gradient(135deg, #f79009 0%, #7f56d9 55%, #3b1f7a 100%)'
          : 'linear-gradient(135deg, #7f56d9 0%, #6172f3 55%, #3b1f7a 100%)'};
`

export const TemplateCard = styled.div`
  position: relative;
  z-index: 1;
  flex: 1;
  min-height: 224px;
  border-radius: 4px;
  background-color: var(--surface-raised);
  padding: 22px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  gap: 32px;
`

export const TemplateCategory = styled.div`
  font-family: ${({ theme }) => theme.fontFamily.cal};
  font-size: 16px;
  color: var(--foreground-muted);
  margin-bottom: 4px;
`

export const TemplateTitle = styled.div`
  font-family: ${({ theme }) => theme.fontFamily.cal};
  font-size: 20px;
  line-height: 1.28;
  color: var(--foreground);
`

export const PopoutCta = styled.div`
  width: 100%;
  max-width: var(--content-m);
  margin: 0 auto;
  padding: 14px 16px 14px 32px;
  border-radius: 800px;
  background-color: var(--rail);
  border: 1px solid var(--brand-border);
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;

  @media (max-width: 767px) {
    border-radius: var(--radius-default);
    flex-direction: column;
    text-align: center;
    padding: 20px;
  }
`

export const PopoutCtaText = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
`

export const PopoutTitle = styled.div`
  font-size: 14.5px;
  font-weight: 600;
  color: var(--foreground);
`

export const PopoutSub = styled.div`
  font-size: 13.5px;
  color: var(--foreground-muted);
`

/* 7. PRICING BENTO & FAQ ACCORDION */
export const BentoHalves = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--bento-gap);
  width: 100%;

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
  }
`

export const PricingCard = styled.div<{ $inner?: boolean }>`
  flex: 1;
  height: 100%;
  border-radius: ${({ $inner }) => ($inner ? '4px' : 'var(--radius-default)')};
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
  align-items: baseline;
  gap: 8px;
`

export const PriceAmount = styled.span`
  font-family: ${({ theme }) => theme.fontFamily.cal};
  font-size: 36px;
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

export const FaqList = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--bento-gap);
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
  line-height: 1.65;
  color: var(--foreground-muted);

  @media (max-width: 640px) {
    padding: 0 18px 16px;
    font-size: 14px;
  }
`

/* 8. SIGNATURE BONSAI DARK FOOTER */
export const FooterTop = styled.div`
  max-width: var(--content-m);
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
`

export const FooterBentoRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--bento-gap);
  width: 100%;

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
  }
`

export const FooterCtaBox = styled.div`
  position: relative;
  border-radius: var(--radius-default);
  min-height: 220px;
  padding: 56px 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: visible;
  background: radial-gradient(circle at 20% 20%, rgba(182, 146, 246, 0.55), transparent 48%),
    linear-gradient(90deg, #7f56d9 0%, #6172f3 52%, #3b1f7a 100%);

  @media (max-width: 640px) {
    min-height: 168px;
    padding: 36px 18px;
  }
`

export const FooterQuoteBox = styled.div`
  border-radius: var(--radius-default);
  background-color: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 255, 255, 0.09);
  padding: 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 32px;
  text-align: left;

  @media (max-width: 640px) {
    padding: 22px 18px;
    gap: 20px;
  }
`

export const FooterQuoteText = styled.p`
  font-family: ${({ theme }) => theme.fontFamily.cal};
  font-size: 20px;
  line-height: 1.38;
  color: var(--foreground);

  @media (max-width: 640px) {
    font-size: 17px;
  }
`

export const FooterAuthorRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`

export const FooterAvatar = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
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

/* WORKFLOW DETAIL MODAL */
export const WorkflowModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(8, 10, 14, 0.78);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`

export const WorkflowModalCard = styled.div`
  width: 100%;
  max-width: 560px;
  border-radius: 8px;
  background-color: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.72);
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 18px;
`

export const WorkflowStepItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 6px;
  background-color: var(--surface-raised);
  border: 1px solid var(--border);
  font-size: 14.5px;
  line-height: 1.5;
  color: var(--foreground-muted);
`

export const StepNum = styled.span`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: var(--brand-soft);
  border: 1px solid var(--brand-border);
  color: var(--brand-light);
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 12px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`
