import styled from 'styled-components'

export const OrbitalWrap = styled.div`
  position: relative;
  width: 100%;
  max-width: 1120px;
  margin: 14px auto 8px;
  padding: 108px 180px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 1024px) {
    padding: 92px 130px;
  }

  @media (max-width: 767px) {
    padding: 72px 64px;
  }

  @media (max-width: 640px) {
    padding: 16px 12px;
    flex-direction: column;
    gap: 16px;
  }
`

export const OrbitalSvg = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: visible;

  @media (max-width: 640px) {
    display: none;
  }
`

export const OrbitalCenter = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 700px;
`

export const OrbitalHeading = styled.h1`
  margin: 0;
  font-family: ${({ theme }) => theme.fontFamily.cal};
  font-size: 56px;
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.025em;
  color: var(--foreground);
  text-align: center;

  @media (max-width: 991px) {
    font-size: 40px;
    line-height: 1.12;
  }

  @media (max-width: 640px) {
    font-size: 32px;
    line-height: 1.14;
  }
`

export const OrbitalNodePill = styled.div<{
  $intensity: number
}>`
  position: absolute;
  z-index: 3;
  transform: translate(-50%, -50%);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 13px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  pointer-events: none;
  background-color: ${({ $intensity }) =>
    `rgba(${Math.round(14 + $intensity * 20)}, ${Math.round(16 + $intensity * 14)}, ${Math.round(24 + $intensity * 30)}, 0.94)`};
  color: ${({ $intensity }) =>
    `rgba(${Math.round(138 + $intensity * 108)}, ${Math.round(146 + $intensity * 102)}, ${Math.round(164 + $intensity * 88)}, ${(0.62 + $intensity * 0.38).toFixed(2)})`};
  border: 1px solid ${({ $intensity }) => `rgba(182, 146, 246, ${(0.12 + $intensity * 0.48).toFixed(2)})`};
  box-shadow: ${({ $intensity }) =>
    $intensity > 0.02
      ? `0 0 ${Math.round(8 + $intensity * 18)}px rgba(127, 86, 217, ${(0.06 + $intensity * 0.34).toFixed(2)})`
      : '0 4px 12px rgba(0, 0, 0, 0.45)'};

  @media (max-width: 640px) {
    display: none;
  }
`

export const MobilePillsRow = styled.div`
  display: none;

  @media (max-width: 640px) {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 6px;
    margin-top: 14px;
  }
`

export const MobilePill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 6px;
  font-size: 11.5px;
  font-weight: 600;
  background-color: var(--surface);
  color: var(--foreground-muted);
  border: 1px solid var(--border);
`
