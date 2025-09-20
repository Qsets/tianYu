import { Global, css } from '@emotion/react';
import { theme } from './theme';

export const GlobalStyles = () => (
  <Global
    styles={css`
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

      html {
        font-size: 16px;
        scroll-behavior: smooth;
      }

      body {
        font-family: ${theme.typography.fontFamily.primary};
        font-weight: ${theme.typography.fontWeight.normal};
        line-height: ${theme.typography.lineHeight.normal};
        color: ${theme.colors.neutral.charcoal};
        background: ${theme.colors.neutral.white};
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        overflow-x: hidden;
      }

      #root {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
      }

      /* 苹果官网级别的滚动条样式 */
      ::-webkit-scrollbar {
        width: 8px;
        height: 8px;
      }

      ::-webkit-scrollbar-track {
        background: ${theme.colors.neutral.lightGray};
        border-radius: ${theme.borderRadius.full};
      }

      ::-webkit-scrollbar-thumb {
        background: ${theme.colors.primary.gradient};
        border-radius: ${theme.borderRadius.full};
        transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeInOut};
      }

      ::-webkit-scrollbar-thumb:hover {
        background: ${theme.colors.primary.gradientReverse};
      }

      /* 选择文本样式 */
      ::selection {
        background: ${theme.colors.alpha.primaryBlue20};
        color: ${theme.colors.primary.blue};
      }

      ::-moz-selection {
        background: ${theme.colors.alpha.primaryBlue20};
        color: ${theme.colors.primary.blue};
      }

      /* 链接样式 */
      a {
        color: inherit;
        text-decoration: none;
        transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeInOut};
      }

      /* 按钮重置 */
      button {
        border: none;
        background: none;
        cursor: pointer;
        font-family: inherit;
        font-size: inherit;
        outline: none;
        transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeInOut};
      }

      /* 输入框样式 */
      input, textarea, select {
        font-family: inherit;
        font-size: inherit;
        border: none;
        outline: none;
        background: transparent;
      }

      /* 图片响应式 */
      img {
        max-width: 100%;
        height: auto;
        display: block;
      }

      /* 标题样式 */
      h1, h2, h3, h4, h5, h6 {
        font-family: ${theme.typography.fontFamily.primary};
        font-weight: ${theme.typography.fontWeight.semibold};
        line-height: ${theme.typography.lineHeight.tight};
        color: ${theme.colors.neutral.charcoal};
      }

      h1 {
        font-size: ${theme.typography.fontSize['5xl']};
        font-weight: ${theme.typography.fontWeight.bold};
      }

      h2 {
        font-size: ${theme.typography.fontSize['4xl']};
      }

      h3 {
        font-size: ${theme.typography.fontSize['3xl']};
      }

      h4 {
        font-size: ${theme.typography.fontSize['2xl']};
      }

      h5 {
        font-size: ${theme.typography.fontSize.xl};
      }

      h6 {
        font-size: ${theme.typography.fontSize.lg};
      }

      /* 段落样式 */
      p {
        font-family: ${theme.typography.fontFamily.secondary};
        line-height: ${theme.typography.lineHeight.relaxed};
        color: ${theme.colors.neutral.darkGray};
      }

      /* 响应式字体大小 */
      @media (max-width: ${theme.breakpoints.md}) {
        html {
          font-size: 14px;
        }

        h1 {
          font-size: ${theme.typography.fontSize['4xl']};
        }

        h2 {
          font-size: ${theme.typography.fontSize['3xl']};
        }

        h3 {
          font-size: ${theme.typography.fontSize['2xl']};
        }
      }

      @media (max-width: ${theme.breakpoints.sm}) {
        html {
          font-size: 13px;
        }

        h1 {
          font-size: ${theme.typography.fontSize['3xl']};
        }

        h2 {
          font-size: ${theme.typography.fontSize['2xl']};
        }

        h3 {
          font-size: ${theme.typography.fontSize.xl};
        }
      }

      /* 动画类 */
      .fade-in {
        animation: fadeIn ${theme.animation.duration.slow} ${theme.animation.easing.easeOut};
      }

      .slide-up {
        animation: slideUp ${theme.animation.duration.slow} ${theme.animation.easing.easeOut};
      }

      .scale-in {
        animation: scaleIn ${theme.animation.duration.normal} ${theme.animation.easing.bounce};
      }

      @keyframes fadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      @keyframes slideUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes scaleIn {
        from {
          opacity: 0;
          transform: scale(0.9);
        }
        to {
          opacity: 1;
          transform: scale(1);
        }
      }

      /* 渐变文字效果 */
      .gradient-text {
        background: ${theme.colors.primary.gradient};
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      /* 毛玻璃效果 */
      .glass-effect {
        background: ${theme.colors.alpha.white90};
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border: 1px solid ${theme.colors.alpha.black10};
      }

      /* 悬停效果 */
      .hover-lift {
        transition: transform ${theme.animation.duration.normal} ${theme.animation.easing.easeOut};
      }

      .hover-lift:hover {
        transform: translateY(-4px);
      }

      /* 焦点可见性 */
      .focus-visible:focus-visible {
        outline: 2px solid ${theme.colors.primary.blue};
        outline-offset: 2px;
      }
    `}
  />
);