import styled, { css } from 'styled-components'

export const Wrapper = styled.div`
  position: relative;
  display: inline-flex;
  user-select: none;
`

export const TriggerBtn = styled.button<{
  $open: boolean
  $fullWidth?: boolean
  $size?: 'default' | 'compact'
  $variant?: 'primary' | 'white'
}>`
  cursor: pointer;
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  white-space: nowrap;
  border-radius: 200px;
  font-size: ${({ $size }) => ($size === 'compact' ? '14px' : '15px')};
  font-weight: 500;
  line-height: 1.4em;
  height: ${({ $size }) => ($size === 'compact' ? '39px' : '50px')};
  padding: ${({ $size }) => ($size === 'compact' ? '0 18px' : '0 24px')};
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;

  ${({ $variant, $open }) =>
    $variant === 'white'
      ? css`
          background-color: ${$open ? 'transparent' : 'var(--foreground)'};
          border: 1px solid ${$open ? 'rgba(237, 241, 247, 0.45)' : 'transparent'};
          color: ${$open ? 'var(--foreground)' : 'var(--rail)'};

          &:hover {
            background-color: transparent;
            border-color: rgba(237, 241, 247, 0.45);
            color: var(--foreground);
          }
        `
      : css`
          background-color: ${$open ? 'var(--brand-hover)' : 'var(--brand)'};
          border: 1px solid ${$open ? 'var(--brand-hover)' : 'var(--brand)'};
          color: var(--brand-foreground);
          box-shadow: ${$open ? '0 0 0 3px rgba(127, 86, 217, 0.3)' : 'none'};

          &:hover {
            background-color: var(--brand-hover);
            border-color: var(--brand-hover);
          }
        `}

  &:hover .dd-roll-text {
    transform: translateY(-100%);
  }
`

export const TriggerRollWrap = styled.span`
  display: inline-flex;
  flex-direction: column;
  height: 1.4em;
  line-height: 1.4em;
  overflow: hidden;
`

export const TriggerRollText = styled.span`
  display: block;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
`

export const ChevronSvg = styled.svg<{ $open: boolean }>`
  flex-shrink: 0;
  opacity: 0.9;
  transition: transform 150ms ease;
  transform: ${({ $open }) => ($open ? 'rotate(180deg)' : 'rotate(0deg)')};
`

export const MenuPanel = styled.div<{ $align?: 'left' | 'center' | 'right' }>`
  position: absolute;
  top: calc(100% + 8px);
  ${({ $align }) =>
    $align === 'left'
      ? css`
          left: 0;
        `
      : $align === 'right'
        ? css`
            right: 0;
          `
        : css`
            left: 50%;
            transform: translateX(-50%);
          `}
  z-index: 140;
  width: 280px;
  max-width: calc(100vw - 32px);
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  box-shadow:
    0 20px 44px -6px rgba(0, 0, 0, 0.72),
    0 0 0 1px rgba(255, 255, 255, 0.04) inset;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 2px;
`

export const MenuItemLink = styled.a`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.55rem 0.65rem;
  border-radius: 6px;
  color: var(--foreground);
  text-align: left;
  transition:
    background-color 120ms ease,
    color 120ms ease;

  &:hover {
    background-color: var(--surface-hover);
    color: var(--brand-light);
  }
`

export const MenuItemButton = styled.button`
  cursor: pointer;
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.55rem 0.65rem;
  border-radius: 6px;
  border: none;
  background: transparent;
  color: var(--foreground);
  text-align: left;
  transition:
    background-color 120ms ease,
    color 120ms ease;

  &:hover {
    background-color: var(--surface-hover);
    color: var(--brand-light);
  }
`

export const MenuDivider = styled.div`
  height: 1px;
  background-color: var(--border);
  margin: 4px 4px;
`

export const IconBadge = styled.span`
  width: 2rem;
  height: 2rem;
  border-radius: 6px;
  background-color: var(--surface-raised);
  border: 1px solid var(--border);
  color: var(--brand-light);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`

export const ItemTextCol = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`

export const ItemTitle = styled.span`
  font-size: 0.84rem;
  font-weight: 600;
  line-height: 1.25;
`

export const ItemSub = styled.span`
  font-size: 0.72rem;
  color: var(--foreground-muted);
  line-height: 1.3;
`

/* DOCKER MODAL */
export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(8, 10, 14, 0.78);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
`

export const ModalCard = styled.div`
  width: 100%;
  max-width: 38rem;
  border-radius: 8px;
  border: 1px solid var(--border);
  background-color: var(--surface);
  box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.78);
  overflow: hidden;
  text-align: left;
`

export const ModalHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.25rem 1.4rem 1rem;
  border-bottom: 1px solid var(--border);
`

export const ModalTitle = styled.h3`
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--foreground);
`

export const ModalSubtitle = styled.p`
  margin-top: 0.3rem;
  font-size: 0.82rem;
  line-height: 1.5;
  color: var(--foreground-muted);
`

export const CloseIconBtn = styled.button`
  cursor: pointer;
  border: none;
  background: transparent;
  color: var(--foreground-muted);
  padding: 0.25rem;
  border-radius: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background-color: var(--surface-hover);
    color: var(--foreground);
  }
`

export const ModalBody = styled.div`
  padding: 1.2rem 1.4rem;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
`

export const TabsBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`

export const TabGroup = styled.div`
  display: inline-flex;
  gap: 0.35rem;
`

export const CodeTabBtn = styled.button<{ $active: boolean }>`
  cursor: pointer;
  height: 2rem;
  padding: 0 0.75rem;
  border-radius: 6px;
  border: 1px solid ${({ $active }) => ($active ? 'var(--brand)' : 'var(--border)')};
  background-color: ${({ $active }) => ($active ? 'var(--brand-soft)' : 'var(--surface-raised)')};
  color: ${({ $active }) => ($active ? '#d6bbfb' : 'var(--foreground-muted)')};
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 0.74rem;
  font-weight: 600;
`

export const CopyBtn = styled.button`
  cursor: pointer;
  height: 2rem;
  padding: 0 0.75rem;
  border-radius: 6px;
  border: 1px solid var(--border);
  background-color: var(--surface-raised);
  color: var(--foreground);
  font-size: 0.76rem;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;

  &:hover {
    background-color: var(--surface-hover);
    border-color: var(--foreground-subtle);
  }
`

export const CodePre = styled.pre`
  margin: 0;
  padding: 1rem 1.05rem;
  border-radius: 6px;
  border: 1px solid var(--border);
  background-color: var(--rail);
  color: var(--foreground);
  font-family: ${({ theme }) => theme.fontFamily.mono};
  font-size: 0.76rem;
  line-height: 1.6;
  overflow-x: auto;
`

export const ModalFooter = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.9rem 1.4rem;
  background-color: var(--rail);
  border-top: 1px solid var(--border);
`

export const LicenseNote = styled.span`
  font-size: 0.76rem;
  color: var(--foreground-muted);
`

export const LicenseLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 2.1rem;
  padding: 0 1rem;
  border-radius: 200px;
  background-color: var(--brand);
  color: var(--brand-foreground);
  font-size: 0.78rem;
  font-weight: 600;
  white-space: nowrap;

  &:hover {
    background-color: var(--brand-hover);
  }
`
