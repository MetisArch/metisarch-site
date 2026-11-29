import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { changeAppLanguage } from '@/i18n'
import { AppLanguage } from '@/i18n/constants'
import { APP_RELEASE_CONFIG } from '@/config/releases'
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
  const [openMenu, setOpenMenu] = useState<'products' | 'useCases' | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const headerRef = useRef<HTMLElement | null>(null)

  const toggleLanguage = () => {
    void changeAppLanguage(isPt ? AppLanguage.EnUS : AppLanguage.PtBR)
  }

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null)
      }
    }
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null)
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
  const useCasesCol1 = t('nav.mega.useCasesCol1', { returnObjects: true }) as MegaItem[]
  const useCasesCol2 = t('nav.mega.useCasesCol2', { returnObjects: true }) as MegaItem[]

  return (
    <NavbarOuter ref={headerRef}>
      <NavbarBg />
      <NavbarContents>
        <NavRowBlock>
          <BrandLink href="/" onClick={() => setOpenMenu(null)}>
            <LogoImg src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/logo.png`} alt="MetisArch Logo" />
            <BrandText>METISARCH</BrandText>
          </BrandLink>

          <DesktopNav aria-label="Primary">
            <NavLinksRow>
              <DropdownTriggerBtn
                type="button"
                $open={openMenu === 'products'}
                aria-expanded={openMenu === 'products'}
                onClick={() => setOpenMenu((prev) => (prev === 'products' ? null : 'products'))}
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

              <DropdownTriggerBtn
                type="button"
                $open={openMenu === 'useCases'}
                aria-expanded={openMenu === 'useCases'}
                onClick={() => setOpenMenu((prev) => (prev === 'useCases' ? null : 'useCases'))}
              >
                <span>{t('nav.useCases')}</span>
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

              <NavLinkItem href="#workflows" onClick={() => setOpenMenu(null)}>
                {t('nav.workflows')}
              </NavLinkItem>
              <NavLinkItem href="#pricing" onClick={() => setOpenMenu(null)}>
                {t('nav.pricing')}
              </NavLinkItem>
              <NavLinkItem href="#faq" onClick={() => setOpenMenu(null)}>
                {t('nav.faq')}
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

      {openMenu === 'products' && (
        <MegaMenuBackdrop>
          <MegaMenuContainer>
            <MegaMenuGrid $cols={3}>
              <MegaCol>
                <MegaHeading>{t('nav.mega.col1Title')}</MegaHeading>
                {Array.isArray(col1Items) &&
                  col1Items.map((item) => (
                    <MegaLink key={item.title} href={item.href} onClick={() => setOpenMenu(null)}>
                      <MegaLinkTitle>{item.title}</MegaLinkTitle>
                      <MegaLinkDesc>{item.desc}</MegaLinkDesc>
                    </MegaLink>
                  ))}
              </MegaCol>

              <MegaCol>
                <MegaHeading>{t('nav.mega.col2Title')}</MegaHeading>
                {Array.isArray(col2Items) &&
                  col2Items.map((item) => (
                    <MegaLink key={item.title} href={item.href} onClick={() => setOpenMenu(null)}>
                      <MegaLinkTitle>{item.title}</MegaLinkTitle>
                      <MegaLinkDesc>{item.desc}</MegaLinkDesc>
                    </MegaLink>
                  ))}
              </MegaCol>

              <MegaCol>
                <MegaHeading>{t('nav.mega.col3Title')}</MegaHeading>
                {Array.isArray(col3Items) &&
                  col3Items.map((item) => (
                    <MegaLink key={item.title} href={item.href} onClick={() => setOpenMenu(null)}>
                      <MegaLinkTitle>{item.title}</MegaLinkTitle>
                      <MegaLinkDesc>{item.desc}</MegaLinkDesc>
                    </MegaLink>
                  ))}
              </MegaCol>

              <MegaFeaturedCard href="#ecosystem" onClick={() => setOpenMenu(null)}>
                <MegaFeaturedBadge>
                  ● {t('nav.mega.featuredBadge')} • v{APP_RELEASE_CONFIG.version}
                </MegaFeaturedBadge>
                <MegaFeaturedTitle>{t('nav.mega.featuredTitle')}</MegaFeaturedTitle>
                <MegaFeaturedDesc>{t('nav.mega.featuredDesc')}</MegaFeaturedDesc>
              </MegaFeaturedCard>
            </MegaMenuGrid>
          </MegaMenuContainer>
        </MegaMenuBackdrop>
      )}

      {openMenu === 'useCases' && (
        <MegaMenuBackdrop>
          <MegaMenuContainer>
            <MegaMenuGrid $cols={2}>
              <MegaCol>
                {Array.isArray(useCasesCol1) &&
                  useCasesCol1.map((item) => (
                    <MegaLink key={item.title} href={item.href} onClick={() => setOpenMenu(null)}>
                      <MegaLinkTitle>{item.title}</MegaLinkTitle>
                      <MegaLinkDesc>{item.desc}</MegaLinkDesc>
                    </MegaLink>
                  ))}
              </MegaCol>

              <MegaCol>
                {Array.isArray(useCasesCol2) &&
                  useCasesCol2.map((item) => (
                    <MegaLink key={item.title} href={item.href} onClick={() => setOpenMenu(null)}>
                      <MegaLinkTitle>{item.title}</MegaLinkTitle>
                      <MegaLinkDesc>{item.desc}</MegaLinkDesc>
                    </MegaLink>
                  ))}
              </MegaCol>

              <MegaFeaturedCard href="#showcase" onClick={() => setOpenMenu(null)}>
                <MegaFeaturedBadge>{t('nav.mega.useCasesFeaturedBadge')}</MegaFeaturedBadge>
                <MegaFeaturedTitle>{t('nav.mega.useCasesFeaturedTitle')}</MegaFeaturedTitle>
                <MegaFeaturedDesc>{t('nav.mega.useCasesFeaturedDesc')}</MegaFeaturedDesc>
              </MegaFeaturedCard>
            </MegaMenuGrid>
          </MegaMenuContainer>
        </MegaMenuBackdrop>
      )}

      {mobileOpen && (
        <MobileDrawer>
          <MobileNavLink href="#pillars" onClick={() => setMobileOpen(false)}>
            {t('nav.products')}
          </MobileNavLink>
          <MobileNavLink href="#showcase" onClick={() => setMobileOpen(false)}>
            {t('nav.useCases')}
          </MobileNavLink>
          <MobileNavLink href="#workflows" onClick={() => setMobileOpen(false)}>
            {t('nav.workflows')}
          </MobileNavLink>
          <MobileNavLink href="#pricing" onClick={() => setMobileOpen(false)}>
            {t('nav.pricing')}
          </MobileNavLink>
          <MobileNavLink href="#faq" onClick={() => setMobileOpen(false)}>
            {t('nav.faq')}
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
