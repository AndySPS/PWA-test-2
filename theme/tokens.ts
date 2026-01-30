
/**
 * MATERIAL 3 DESIGN TOKENS
 * Values based on the standard M3 Baseline Palette
 */

export const M3_TOKENS = {
  colors: {
    primary: {
      base: '#6750A4',
      on: '#FFFFFF',
      container: '#EADDFF',
      onContainer: '#21005D',
    },
    secondary: {
      base: '#625B71',
      on: '#FFFFFF',
      container: '#E8DEF8',
      onContainer: '#1D192B',
    },
    tertiary: {
      base: '#7D5260',
      on: '#FFFFFF',
      container: '#FFD8E4',
      onContainer: '#31111D',
    },
    surface: {
      base: '#FEF7FF',
      on: '#1D1B20',
      variant: '#E7E0EC',
      onVariant: '#49454F',
    },
    outline: '#79747E',
    error: {
      base: '#B3261E',
      on: '#FFFFFF',
      container: '#F9DEDC',
      onContainer: '#410E0B',
    }
  },
  spacing: (n: number) => `${n * 8}px`, // 8dp Grid Logic
  radius: {
    none: '0px',
    small: '8px',
    medium: '12px',
    large: '16px',
    extraLarge: '28px',
    full: '9999px',
  },
  typography: {
    display: 'text-6xl font-normal leading-tight tracking-tight',
    headline: 'text-3xl font-normal leading-snug',
    title: 'text-xl font-medium leading-normal tracking-wide',
    body: 'text-base font-normal leading-relaxed tracking-normal',
    label: 'text-sm font-medium leading-none tracking-wider',
  }
};
