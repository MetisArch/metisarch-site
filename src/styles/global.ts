import { createGlobalStyle } from 'styled-components'

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || ''

export const GlobalStyles = createGlobalStyle`
  @font-face {
    font-family: 'Cal Sans';
    src: url('${BASE_PATH}/CalSans-SemiBold.ttf') format('truetype');
    font-weight: 400 700;
    font-style: normal;
    font-display: swap;
  }

  :root {
    color-scheme: dark;

    /* Exact MetisArch Desktop Dark Theme Tokens */
    --background: #0c0e14;
    --sidebar: #0c0e14;
    --rail: #090a0f;
    --surface: #10131b;
    --surface-raised: #131722;
    --surface-hover: #161b29;

    --foreground: #edf1f7;
    --foreground-muted: #828c9e;
    --foreground-subtle: #636a79;

    --accent: #191e2b;
    --border: #1c2231;
    --border-soft: #181c29;
    --editor-active-line: #151924;
    --selection: rgb(127 86 217 / 20%);

    --brand: #7f56d9;
    --brand-light: #b692f6;
    --brand-foreground: #ffffff;
    --brand-hover: #7048c6;
    --brand-soft: rgb(127 86 217 / 15%);
    --brand-border: rgb(127 86 217 / 35%);

    /* Metis Signature Brand Gradient Palette */
    --metis-grad-1: #7f56d9;
    --metis-grad-2: #6172f3;
    --metis-grad-3: #3b1f7a;

    --danger: #f04438;
    --danger-soft: rgb(240 68 56 / 12%);
    --danger-border: rgb(240 68 56 / 25%);

    --success: #12b76a;
    --success-soft: rgb(18 183 106 / 12%);
    --success-border: rgb(18 183 106 / 25%);

    --warning: #f79009;
    --warning-soft: rgb(247 144 9 / 12%);
    --warning-border: rgb(247 144 9 / 25%);

    --info: #6172f3;
    --info-soft: rgb(97 114 243 / 12%);
    --info-border: rgb(97 114 243 / 25%);

    /* Bonsai-inspired Bento Layout Geometry */
    --navbar-height: 72px;
    --section-padding: 96px;
    --section-padding-sm: 48px;
    --container-max: 1428px;
    --content-xl: 1138px;
    --content-l: 896px;
    --content-m: 654px;
    --bento-gap: 6px;
    --radius-default: 6px;

    --shadow-sm: 0 2px 6px rgb(0 0 0 / 28%);
    --shadow-md: 0 12px 28px -4px rgb(0 0 0 / 45%), 0 4px 10px -2px rgb(0 0 0 / 25%);
  }

  @media (max-width: 991px) {
    :root {
      --section-padding: 72px;
      --navbar-height: 64px;
    }
  }

  *,
  *::after,
  *::before {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: clip;
  }

  body {
    min-height: 100vh;
    background-color: var(--background);
    color: var(--foreground);
    font-family: ${({ theme }) => theme.fontFamily.sans};
    font-size: 16px;
    line-height: 1.5;
    letter-spacing: -0.011em;
    overflow-x: clip;
  }

  ::selection {
    background: var(--selection);
    color: var(--foreground);
  }

  h1,
  h2,
  h3,
  h4,
  .font-cal {
    font-family: ${({ theme }) => theme.fontFamily.cal};
    font-weight: 600;
    color: var(--foreground);
  }

  button,
  input,
  textarea,
  select {
    font-family: inherit;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  ul,
  ol {
    list-style: none;
  }

  img {
    display: block;
    max-width: 100%;
  }

  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-thumb {
    border: 2px solid transparent;
    border-radius: 999px;
    background: var(--border);
    background-clip: padding-box;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: var(--foreground-subtle);
    background-clip: padding-box;
  }

  ::-webkit-scrollbar-track {
    background: transparent;
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
`
