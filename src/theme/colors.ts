export const colors = {
  // Warm gradient colors
  primary: {
    50: '#FFF7ED',   // Very light peach
    100: '#FFEDD5',  // Light peach
    200: '#FED7AA',  // Soft peach
    300: '#FDBA74',  // Medium peach
    400: '#FB923C',  // Orange
    500: '#F97316',  // Primary orange
    600: '#EA580C',  // Dark orange
    700: '#C2410C',  // Darker orange
    800: '#9A3412',  // Very dark orange
    900: '#7C2D12',  // Darkest orange
  },
  
  // Secondary warm colors
  secondary: {
    50: '#FEFCE8',   // Very light yellow
    100: '#FEF3C7',  // Light yellow
    200: '#FDE68A',  // Soft yellow
    300: '#FCD34D',  // Medium yellow
    400: '#FBBF24',  // Golden yellow
    500: '#F59E0B',  // Primary yellow
  },
  
  // Neutral warm tones
  neutral: {
    50: '#FAFAF9',   // Warm white
    100: '#F5F5F4',  // Light warm gray
    200: '#E7E5E4',  // Soft warm gray
    300: '#D6D3D1',  // Medium warm gray
    400: '#A8A29E',  // Dark warm gray
    500: '#78716C',  // Primary warm gray
    600: '#57534E',  // Dark warm gray
    700: '#44403C',  // Darker warm gray
    800: '#292524',  // Very dark warm gray
    900: '#1C1917',  // Darkest warm gray
  },
  
  // Background gradients
  gradients: {
    splash: ['#FFEDD5', '#FED7AA', '#FDBA74'],
    player: ['#FFF7ED', '#FFEDD5', '#FED7AA'],
    trackList: ['#FEFCE8', '#FEF3C7', '#FDE68A'],
  },
  
  // Text colors
  text: {
    primary: '#1C1917',    // Dark warm gray
    secondary: '#57534E',  // Medium warm gray
    light: '#FAFAF9',      // Light warm white
    accent: '#F97316',     // Primary orange
  },
  
  // Status colors
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  
  // Transparent colors
  overlay: 'rgba(0, 0, 0, 0.3)',
  card: 'rgba(255, 255, 255, 0.9)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 40,
    fontFamily: 'SF-Pro-Display-Bold',
  },
  h2: {
    fontSize: 28,
    fontWeight: '600' as const,
    lineHeight: 36,
    fontFamily: 'SF-Pro-Display-Bold',
  },
  h3: {
    fontSize: 24,
    fontWeight: '600' as const,
    lineHeight: 32,
    fontFamily: 'SF-Pro-Display-Bold',
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
    fontFamily: 'SF-Pro-Display-Bold',
  },
  bodyLarge: {
    fontSize: 18,
    fontWeight: '400' as const,
    lineHeight: 28,
    fontFamily: 'SF-Pro-Display-Bold',
  },
  caption: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
    fontFamily: 'SF-Pro-Display-Bold',
  },
};
