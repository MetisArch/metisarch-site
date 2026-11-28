import styled from 'styled-components'
import Link from 'next/link'

export const NavbarOuter = styled.header`
  position: sticky;
  top: 0;
  z-index: 90;
  height: var(--navbar-height);
  width: 100%;
`

export const NavbarBg = styled.div`
  position: absolute;
  inset: 0;
  background-color: rgba(12, 14, 20, 0.86);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
  pointer-events: none;
`

export const NavbarContents = styled.div`
  position: relative;
  z-index: 2;
  height: 100%;
  width: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  @media (max-width: 767px) {
    padding: 0 16px;
  }
`

export const NavRowBlock = styled.div`
  display: flex;
  align-items: center;
  gap: 28px;
  height: 100%;
`

export const BrandLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
`

export const LogoImg = styled.img`
  width: 26px;
  height: 26px;
  border-radius: 50%;
  object-fit: cover;
`

export const BrandText = styled.span`
  font-family: ${({ theme }) => theme.fontFamily.cal};
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--foreground);
`

export const DesktopNav = styled.nav`
  display: none;
  align-items: center;
  height: 100%;

  @media (min-width: 992px) {
    display: flex;
  }
`

export const NavLinksRow = styled.div`
  display: flex;
  align-items: center;
  height: 100%;
  gap: 4px;
`

export const NavLinkItem = styled.a`
  display: inline-flex;
  align-items: center;
  height: 100%;
  padding: 0 14px;
  font-size: 14px;
  font-weight: 500;
  color: var(--foreground-muted);
  transition: color 0.2s ease;

  &:hover {
    color: var(--foreground);
  }
`

export const DropdownTriggerBtn = styled.button<{ $open: boolean }>`
  cursor: pointer;
  border: none;
  background: transparent;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 100%;
  padding: 0 14px;
  font-size: 14px;
  font-weight: 500;
  color: ${({ $open }) => ($open ? 'var(--foreground)' : 'var(--foreground-muted)')};
  transition: color 0.2s ease;

  &:hover {
    color: var(--foreground);
  }

  svg {
    transition: transform 0.2s ease;
    transform: ${({ $open }) => ($open ? 'rotate(180deg)' : 'rotate(0deg)')};
  }
`

export const MegaMenuBackdrop = styled.div`
  position: fixed;
  top: var(--navbar-height);
  left: 0;
  right: 0;
  z-index: 85;
  background-color: var(--surface);
  border-bottom: 1px solid var(--border);
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.55);
`

export const MegaMenuContainer = styled.div`
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 28px 24px 32px;
`

export const MegaMenuGrid = styled.div<{ $cols: number }>`
  display: grid;
  grid-template-columns: ${({ $cols }) => `repeat(${$cols}, minmax(0, 1fr)) 320px`};
  gap: 28px;
  align-items: start;
`

export const MegaCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`

export const MegaHeading = styled.div`
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--foreground-subtle);
  padding: 0 10px 6px;
`

export const MegaLink = styled.a`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px;
  border-radius: 6px;
  transition: background-color 0.16s ease;

  &:hover {
    background-color: var(--surface-hover);
  }
`

export const MegaLinkTitle = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: var(--foreground);
`

export const MegaLinkDesc = styled.span`
  font-size: 12.5px;
  line-height: 1.45;
  color: var(--foreground-muted);
`

export const MegaFeaturedCard = styled.a`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 18px;
  border-radius: 6px;
  background: linear-gradient(135deg, rgba(127, 86, 217, 0.2) 0%, rgba(97, 114, 243, 0.12) 55%, #131722 100%);
  border: 1px solid var(--brand-border);
  transition:
    border-color 0.2s ease,
    transform 0.2s ease;

  &:hover {
    border-color: var(--brand);
    transform: translateY(-2px);
  }
`

export const MegaFeaturedBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  width: fit-content;
  padding: 4px 10px;
  border-radius: 200px;
  background: var(--rail);
  border: 1px solid var(--brand-border);
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 11px;
  color: var(--brand-light);
`

export const MegaFeaturedTitle = styled.div`
  font-family: ${({ theme }) => theme.fontFamily.cal};
  font-size: 17px;
  font-weight: 600;
  color: var(--foreground);
`

export const MegaFeaturedDesc = styled.div`
  font-size: 13px;
  line-height: 1.5;
  color: var(--foreground-muted);
`

export const NavButtons = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`

export const DesktopUtilityLink = styled.a`
  display: none;
  font-size: 14px;
  font-weight: 500;
  color: var(--foreground-muted);
  padding: 0 10px;
  transition: color 0.2s ease;

  &:hover {
    color: var(--foreground);
  }

  @media (min-width: 768px) {
    display: inline-flex;
    align-items: center;
  }
`

export const LangBtn = styled.button`
  cursor: pointer;
  height: 32px;
  padding: 0 10px;
  border-radius: 200px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--foreground-muted);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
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

export const DesktopCtaWrap = styled.div`
  display: none;

  @media (min-width: 640px) {
    display: block;
  }
`

export const MobileMenuBtn = styled.button`
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 39px;
  height: 39px;
  border-radius: 6px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--foreground);

  @media (min-width: 992px) {
    display: none;
  }
`

export const MobileDrawer = styled.div`
  position: fixed;
  top: var(--navbar-height);
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 88;
  background-color: var(--background);
  padding: 24px 20px 40px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;

  @media (min-width: 992px) {
    display: none;
  }
`

export const MobileNavLink = styled.a`
  font-family: ${({ theme }) => theme.fontFamily.cal};
  font-size: 20px;
  font-weight: 600;
  color: var(--foreground);
  padding: 12px 4px;
  border-bottom: 1px solid var(--border);
`

export const MobileActions = styled.div`
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`
