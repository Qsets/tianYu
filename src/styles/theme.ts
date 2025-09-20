// 天谕设计 - 蓝粉渐变商务色系主题配置
// Pantone 15-3919 TCX (蓝色) + Pantone 12-2905 TCX (粉色)

export const theme = {
  colors: {
    // 主色调 - 蓝粉渐变
    primary: {
      blue: '#6B73FF',      // Pantone 15-3919 TCX 近似色
      pink: '#FF9EC7',      // Pantone 12-2905 TCX 近似色
      gradient: 'linear-gradient(135deg, #6B73FF 0%, #FF9EC7 100%)',
      gradientReverse: 'linear-gradient(135deg, #FF9EC7 0%, #6B73FF 100%)',
    },
    
    // 辅助色调
    secondary: {
      lightBlue: '#E8EAFF',
      lightPink: '#FFE8F3',
      darkBlue: '#4A52CC',
      darkPink: '#E67BA8',
    },
    
    // 中性色
    neutral: {
      white: '#FFFFFF',
      lightGray: '#F8F9FA',
      gray: '#E9ECEF',
      darkGray: '#6C757D',
      charcoal: '#343A40',
      black: '#000000',
    },
    
    // 功能色
    functional: {
      success: '#28A745',
      warning: '#FFC107',
      error: '#DC3545',
      info: '#17A2B8',
    },
    
    // 透明度变体
    alpha: {
      primaryBlue10: 'rgba(107, 115, 255, 0.1)',
      primaryBlue20: 'rgba(107, 115, 255, 0.2)',
      primaryPink10: 'rgba(255, 158, 199, 0.1)',
      primaryPink20: 'rgba(255, 158, 199, 0.2)',
      white90: 'rgba(255, 255, 255, 0.9)',
      black10: 'rgba(0, 0, 0, 0.1)',
      black20: 'rgba(0, 0, 0, 0.2)',
    }
  },
  
  // 字体系统
  typography: {
    fontFamily: {
      primary: '"SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      secondary: '"SF Pro Text", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      mono: '"SF Mono", Monaco, "Cascadia Code", "Roboto Mono", Consolas, monospace',
    },
    
    fontSize: {
      xs: '0.75rem',    // 12px
      sm: '0.875rem',   // 14px
      base: '1rem',     // 16px
      lg: '1.125rem',   // 18px
      xl: '1.25rem',    // 20px
      '2xl': '1.5rem',  // 24px
      '3xl': '1.875rem', // 30px
      '4xl': '2.25rem', // 36px
      '5xl': '3rem',    // 48px
      '6xl': '3.75rem', // 60px
    },
    
    fontWeight: {
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
    },
    
    lineHeight: {
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.75,
    }
  },
  
  // 间距系统
  spacing: {
    xs: '0.25rem',   // 4px
    sm: '0.5rem',    // 8px
    md: '1rem',      // 16px
    lg: '1.5rem',    // 24px
    xl: '2rem',      // 32px
    '2xl': '3rem',   // 48px
    '3xl': '4rem',   // 64px
    '4xl': '6rem',   // 96px
    '5xl': '8rem',   // 128px
  },
  
  // 圆角系统
  borderRadius: {
    none: '0',
    sm: '0.25rem',   // 4px
    md: '0.5rem',    // 8px
    lg: '0.75rem',   // 12px
    xl: '1rem',      // 16px
    '2xl': '1.5rem', // 24px
    full: '9999px',
  },
  
  // 阴影系统
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    gradient: '0 10px 30px -5px rgba(107, 115, 255, 0.3), 0 4px 6px -2px rgba(255, 158, 199, 0.2)',
  },
  
  // 动画系统
  animation: {
    duration: {
      fast: '150ms',
      normal: '300ms',
      slow: '500ms',
    },
    
    easing: {
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
      easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
      bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    }
  },
  
  // 断点系统
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
  
  // Z-index 层级
  zIndex: {
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modal: 1040,
    popover: 1050,
    tooltip: 1060,
  }
};

export type Theme = typeof theme;