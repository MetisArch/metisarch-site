import React from 'react'
import styled, { css } from 'styled-components'

export type PillVariant = 'primary' | 'secondary' | 'white'
export type PillSize = 'default' | 'compact'

interface StyledPillProps {
  $variant: PillVariant
  $size: PillSize
  $fullWidth?: boolean
}

const pillStyles = css<StyledPillProps>`
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};
  height: ${({ $size }) => ($size === 'compact' ? '39px' : '50px')};
  padding: ${({ $size }) => ($size === 'compact' ? '0 18px' : '0 24px')};
  border-radius: 200px;
  font-size: ${({ $size }) => ($size === 'compact' ? '14px' : '15px')};
  font-weight: 500;
  line-height: 1.4em;
  white-space: nowrap;
  text-decoration: none;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease,
    box-shadow 0.2s ease;

  ${({ $variant }) =>
    $variant === 'primary' &&
    css`
      background-color: var(--brand);
      color: var(--brand-foreground);
      border: 1px solid var(--brand);

      &:hover {
        background-color: var(--brand-hover);
        border-color: var(--brand-hover);
      }
    `}

  ${({ $variant }) =>
    $variant === 'secondary' &&
    css`
      background-color: transparent;
      color: var(--foreground);
      border: 1px solid var(--border);

      &:hover {
        background-color: var(--surface-hover);
        border-color: var(--brand-border);
      }
    `}

  ${({ $variant }) =>
    $variant === 'white' &&
    css`
      background-color: var(--foreground);
      color: var(--rail);
      border: 1px solid transparent;

      &:hover {
        background-color: transparent;
        color: var(--foreground);
        border-color: rgba(237, 241, 247, 0.35);
      }
    `}

  &:hover .pill-roll-text {
    transform: translateY(-100%);
  }
`

const StyledAnchor = styled.a<StyledPillProps>`
  ${pillStyles}
`

const StyledButton = styled.button<StyledPillProps>`
  ${pillStyles}
`

export const RollTextWrapper = styled.span`
  position: relative;
  z-index: 1;
  display: inline-flex;
  flex-direction: column;
  height: 1.4em;
  line-height: 1.4em;
  overflow: hidden;
`

export const RollText = styled.span`
  display: block;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
`

interface PillButtonProps {
  children: string
  variant?: PillVariant
  size?: PillSize
  fullWidth?: boolean
  href?: string
  target?: string
  rel?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  ariaLabel?: string
}

export const PillButton: React.FC<PillButtonProps> = ({
  children,
  variant = 'primary',
  size = 'default',
  fullWidth = false,
  href,
  target,
  rel,
  onClick,
  type = 'button',
  ariaLabel,
}) => {
  const inner = (
    <RollTextWrapper>
      <RollText className="pill-roll-text">{children}</RollText>
      <RollText className="pill-roll-text" aria-hidden="true">
        {children}
      </RollText>
    </RollTextWrapper>
  )

  if (href) {
    return (
      <StyledAnchor
        href={href}
        target={target}
        rel={rel}
        $variant={variant}
        $size={size}
        $fullWidth={fullWidth}
        aria-label={ariaLabel}
        onClick={onClick}
      >
        {inner}
      </StyledAnchor>
    )
  }

  return (
    <StyledButton
      type={type}
      $variant={variant}
      $size={size}
      $fullWidth={fullWidth}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      {inner}
    </StyledButton>
  )
}
