import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { changeAppLanguage } from '@/i18n'
import { AppLanguage } from '@/i18n/constants'
import { APP_RELEASE_CONFIG } from '@/config/releases'
import { trackEvent } from '@/utils/analytics'
import { DownloadDropdown } from '@/components/DownloadDropdown'
import { PillButton } from '@/components/PillButton'
import {
  BrandLink,
  BrandText,
  DesktopCtaWrap,
  DesktopNav,
  DesktopUtilityLink,
  DropdownTriggerBtn,
  LangBtn,
  LogoImg,
  MegaCol,
  MegaFeaturedBadge,
  MegaFeaturedCard,
  MegaFeaturedDesc,
  MegaFeaturedTitle,
  MegaHeading,
  MegaLink,
  MegaLinkDesc,
  MegaLinkTitle,
  MegaMenuBackdrop,
  MegaMenuContainer,
  MegaMenuGrid,
  MobileActions,
  MobileDrawer,
  MobileMenuBtn,
  MobileNavLink,
  NavbarBg,
  NavbarContents,
  NavbarOuter,
  NavButtons,
  NavLinkItem,
  NavLinksRow,
  NavRowBlock,
} from './styles'

interface MegaItem {
  title: string
  desc: string
  href: string
}

export const Header: React.FC = () => {
  const { t, i18n } = useTranslation()
  const isPt = i18n.language !== AppLanguage.EnUS
  const [productsOpen, setProductsOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const headerRef = useRef<HTMLElement | null>(null)

  const toggleLanguage = () => {
    const nextLang = isPt ? AppLanguage.EnUS : AppLanguage.PtBR
    trackEvent('language_switch', {
      from: isPt ? AppLanguage.PtBR : AppLanguage.EnUS,
      to: nextLang,
      location: 'header',
    })
    void changeAppLanguage(nextLang)
  }

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setProductsOpen(false)
      }
    }
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProductsOpen(false)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEsc)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEsc)
    }
  }, [])

  const col1Items = t('nav.mega.col1Items', { returnObjects: true }) as MegaItem[]
  const col2Items = t('nav.mega.col2Items', { returnObjects: true }) as MegaItem[]
  const col3Items = t('nav.mega.col3Items', { returnObjects: true }) as MegaItem[]

  return (
    <NavbarOuter ref={headerRef}>
      <NavbarBg />
      <NavbarContents>
        <NavRowBlock>
          <BrandLink href="/" onClick={() => setProductsOpen(false)}>
            <LogoImg src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/logo.png`} alt="MetisArch Logo" />
            <BrandText>METISARCH</BrandText>
          </BrandLink>

          <DesktopNav aria-label="Primary">
            <NavLinksRow>
              <DropdownTriggerBtn
                type="button"
                $open={productsOpen}
                aria-expanded={productsOpen}
                onClick={() => setProductsOpen((prev) => !prev)}
              >
                <span>{t('nav.products')}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </DropdownTriggerBtn>

              <NavLinkItem href="/#security" onClick={() => setProductsOpen(false)}>
                {t('nav.security')}
              </NavLinkItem>
              <NavLinkItem href="/#pricing" onClick={() => setProductsOpen(false)}>
                {t('nav.pricing')}
              </NavLinkItem>
              <NavLinkItem href="/#faq" onClick={() => setProductsOpen(false)}>
                {t('nav.faq')}
              </NavLinkItem>
              <NavLinkItem href="/docs" onClick={() => setProductsOpen(false)}>
                {t('nav.docs')}
              </NavLinkItem>
            </NavLinksRow>
          </DesktopNav>
        </NavRowBlock>

        <NavButtons>
          <LangBtn type="button" onClick={toggleLanguage} aria-label="Alternar idioma / Switch language">
            {t('nav.langSwitch')}
          </LangBtn>
          <DesktopUtilityLink href={APP_RELEASE_CONFIG.releasesPageUrl} target="_blank" rel="noopener noreferrer">
            {t('nav.releases')}
          </DesktopUtilityLink>
          <DesktopCtaWrap>
            <DownloadDropdown label={t('nav.download')} size="compact" align="right" />
          </DesktopCtaWrap>
          <MobileMenuBtn
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="4" x2="20" y1="8" y2="8" />
                <line x1="4" x2="20" y1="16" y2="16" />
              </svg>
            )}
          </MobileMenuBtn>
        </NavButtons>
      </NavbarContents>

      {productsOpen && (
        <MegaMenuBackdrop>
          <MegaMenuContainer>
            <MegaMenuGrid>
              <MegaCol>
                <MegaHeading>{t('nav.mega.col1Title')}</MegaHeading>
                {Array.isArray(col1Items) &&
                  col1Items.map((item) => (
                    <MegaLink key={item.title} href={item.href} onClick={() => setProductsOpen(false)}>
                      <MegaLinkTitle>{item.title}</MegaLinkTitle>
                      <MegaLinkDesc>{item.desc}</MegaLinkDesc>
                    </MegaLink>
                  ))}
              </MegaCol>

              <MegaCol>
                <MegaHeading>{t('nav.mega.col2Title')}</MegaHeading>
                {Array.isArray(col2Items) &&
                  col2Items.map((item) => (
                    <MegaLink key={item.title} href={item.href} onClick={() => setProductsOpen(false)}>
                      <MegaLinkTitle>{item.title}</MegaLinkTitle>
                      <MegaLinkDesc>{item.desc}</MegaLinkDesc>
                    </MegaLink>
                  ))}
              </MegaCol>

              <MegaCol>
                <MegaHeading>{t('nav.mega.col3Title')}</MegaHeading>
                {Array.isArray(col3Items) &&
                  col3Items.map((item) => (
                    <MegaLink key={item.title} href={item.href} onClick={() => setProductsOpen(false)}>
                      <MegaLinkTitle>{item.title}</MegaLinkTitle>
                      <MegaLinkDesc>{item.desc}</MegaLinkDesc>
                    </MegaLink>
                  ))}
              </MegaCol>

              <MegaFeaturedCard href="/#integrations" onClick={() => setProductsOpen(false)}>
                <MegaFeaturedBadge>● {t('nav.mega.featuredBadge')}</MegaFeaturedBadge>
                <MegaFeaturedTitle>{t('nav.mega.featuredTitle')}</MegaFeaturedTitle>
                <MegaFeaturedDesc>{t('nav.mega.featuredDesc')}</MegaFeaturedDesc>
              </MegaFeaturedCard>
            </MegaMenuGrid>
          </MegaMenuContainer>
        </MegaMenuBackdrop>
      )}

      {mobileOpen && (
        <MobileDrawer>
          <MobileNavLink href="/#integrations" onClick={() => setMobileOpen(false)}>
            {t('nav.products')}
          </MobileNavLink>
          <MobileNavLink href="/#security" onClick={() => setMobileOpen(false)}>
            {t('nav.security')}
          </MobileNavLink>
          <MobileNavLink href="/#pricing" onClick={() => setMobileOpen(false)}>
            {t('nav.pricing')}
          </MobileNavLink>
          <MobileNavLink href="/#faq" onClick={() => setMobileOpen(false)}>
            {t('nav.faq')}
          </MobileNavLink>
          <MobileNavLink href="/docs" onClick={() => setMobileOpen(false)}>
            {t('nav.docs')}
          </MobileNavLink>
          <MobileActions>
            <DownloadDropdown label={t('nav.download')} fullWidth />
            <PillButton
              href={APP_RELEASE_CONFIG.releasesPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              fullWidth
            >
              {t('nav.releases')}
            </PillButton>
          </MobileActions>
        </MobileDrawer>
      )}
    </NavbarOuter>
  )
}
