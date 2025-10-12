// Track-specific color themes for meditation player screens
// Each theme includes base color and calculated sub-shades for UI components

export interface TrackTheme {
  name: string;
  baseColor: string;
  backgroundGradient: [string, string, string];
  primaryButton: string;
  secondaryButtons: string;
  progressBarFilled: string;
  progressBarUnfilled: string;
  titleText: string;
  iconColor: string;
  breathingCircle: string;
  innerCircle: string;
  outerRing: string;
  containerBackground: string;
}

// Helper function to lighten a color by percentage
const lightenColor = (color: string, percent: number): string => {
  const num = parseInt(color.replace("#", ""), 16);
  const amt = Math.round(2.55 * percent);
  const R = (num >> 16) + amt;
  const G = (num >> 8 & 0x00FF) + amt;
  const B = (num & 0x0000FF) + amt;
  return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
    (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
    (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
};

// Helper function to darken a color by percentage
const darkenColor = (color: string, percent: number): string => {
  const num = parseInt(color.replace("#", ""), 16);
  const amt = Math.round(2.55 * percent);
  const R = (num >> 16) - amt;
  const G = (num >> 8 & 0x00FF) - amt;
  const B = (num & 0x0000FF) - amt;
  return "#" + (0x1000000 + (R > 255 ? 255 : R < 0 ? 0 : R) * 0x10000 +
    (G > 255 ? 255 : G < 0 ? 0 : G) * 0x100 +
    (B > 255 ? 255 : B < 0 ? 0 : B) * 0x100).toString(16).slice(1);
};

// Helper function to create very light shade for container background
const createVeryLightShade = (color: string): string => {
  // Convert hex to RGB
  const hex = color.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  
  // Mix with white (255, 255, 255) at 70% white, 30% original color for more visibility
  const newR = Math.round(r * 0.3 + 255 * 0.7);
  const newG = Math.round(g * 0.3 + 255 * 0.7);
  const newB = Math.round(b * 0.3 + 255 * 0.7);
  
  // Convert back to hex
  const toHex = (n: number) => {
    const hex = n.toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  
  return `#${toHex(newR)}${toHex(newG)}${toHex(newB)}`;
};

export const trackThemes: { [key: string]: TrackTheme } = {
  '1': { // Daily Meditation → Soft Orange
    name: 'Daily Meditation',
    baseColor: '#FFB74D',
    backgroundGradient: ['#FFE0B2', '#FFB74D', '#FF8A65'],
    primaryButton: '#FFB74D',
    secondaryButtons: '#FFD180',
    progressBarFilled: '#F57C00',
    progressBarUnfilled: '#FFE0B2',
    titleText: '#E65100',
    iconColor: '#E65100',
    breathingCircle: '#FFB74D',
    innerCircle: '#FFE0B2',
    outerRing: '#FFD180',
    containerBackground: createVeryLightShade('#FFB74D'),
  },
  '2': { // Meditation for Sleep → Lavender Purple
    name: 'Meditation for Sleep',
    baseColor: '#BA68C8',
    backgroundGradient: ['#E1BEE7', '#BA68C8', '#9C27B0'],
    primaryButton: '#BA68C8',
    secondaryButtons: '#CE93D8',
    progressBarFilled: '#8E24AA',
    progressBarUnfilled: '#E1BEE7',
    titleText: '#6A1B9A',
    iconColor: '#6A1B9A',
    breathingCircle: '#BA68C8',
    innerCircle: '#E1BEE7',
    outerRing: '#CE93D8',
    containerBackground: createVeryLightShade('#BA68C8'),
  },
  '3': { // Meditation for Stress → Mint Green
    name: 'Meditation for Stress',
    baseColor: '#81C784',
    backgroundGradient: ['#C8E6C9', '#81C784', '#4CAF50'],
    primaryButton: '#81C784',
    secondaryButtons: '#A5D6A7',
    progressBarFilled: '#388E3C',
    progressBarUnfilled: '#C8E6C9',
    titleText: '#1B5E20',
    iconColor: '#1B5E20',
    breathingCircle: '#81C784',
    innerCircle: '#C8E6C9',
    outerRing: '#A5D6A7',
    containerBackground: createVeryLightShade('#81C784'),
  },
  '4': { // Start Your Day Meditation → Golden Yellow
    name: 'Start Your Day Meditation',
    baseColor: '#FFD54F',
    backgroundGradient: ['#FFF9C4', '#FFD54F', '#FFC107'],
    primaryButton: '#FFD54F',
    secondaryButtons: '#FFECB3',
    progressBarFilled: '#F57F17',
    progressBarUnfilled: '#FFF9C4',
    titleText: '#E65100',
    iconColor: '#E65100',
    breathingCircle: '#FFD54F',
    innerCircle: '#FFF9C4',
    outerRing: '#FFECB3',
    containerBackground: createVeryLightShade('#FFD54F'),
  },
  '5': { // Self Love Meditation → Rose Pink
    name: 'Self Love Meditation',
    baseColor: '#F06292',
    backgroundGradient: ['#F8BBD9', '#F06292', '#E91E63'],
    primaryButton: '#F06292',
    secondaryButtons: '#F48FB1',
    progressBarFilled: '#C2185B',
    progressBarUnfilled: '#F8BBD9',
    titleText: '#880E4F',
    iconColor: '#880E4F',
    breathingCircle: '#F06292',
    innerCircle: '#F8BBD9',
    outerRing: '#F48FB1',
    containerBackground: createVeryLightShade('#F06292'),
  },
  '6': { // Anywhere Meditation → Light Cyan
    name: 'Anywhere Meditation',
    baseColor: '#80DEEA',
    backgroundGradient: ['#B2EBF2', '#80DEEA', '#4DD0E1'],
    primaryButton: '#80DEEA',
    secondaryButtons: '#A7F3D0',
    progressBarFilled: '#00ACC1',
    progressBarUnfilled: '#B2EBF2',
    titleText: '#006064',
    iconColor: '#006064',
    breathingCircle: '#80DEEA',
    innerCircle: '#B2EBF2',
    outerRing: '#A7F3D0',
    containerBackground: createVeryLightShade('#80DEEA'),
  },
  '7': { // Meditation for Anger → Coral Red
    name: 'Meditation for Anger',
    baseColor: '#E57373',
    backgroundGradient: ['#FFCDD2', '#E57373', '#EF5350'],
    primaryButton: '#E57373',
    secondaryButtons: '#FFAB91',
    progressBarFilled: '#D32F2F',
    progressBarUnfilled: '#FFCDD2',
    titleText: '#B71C1C',
    iconColor: '#B71C1C',
    breathingCircle: '#E57373',
    innerCircle: '#FFCDD2',
    outerRing: '#FFAB91',
    containerBackground: createVeryLightShade('#E57373'),
  },
  '8': { // Meditation for Anxiety → Ocean Teal
    name: 'Meditation for Anxiety',
    baseColor: '#4DB6AC',
    backgroundGradient: ['#B2DFDB', '#4DB6AC', '#26A69A'],
    primaryButton: '#4DB6AC',
    secondaryButtons: '#80CBC4',
    progressBarFilled: '#00695C',
    progressBarUnfilled: '#B2DFDB',
    titleText: '#004D40',
    iconColor: '#004D40',
    breathingCircle: '#4DB6AC',
    innerCircle: '#B2DFDB',
    outerRing: '#80CBC4',
    containerBackground: createVeryLightShade('#4DB6AC'),
  },
  '9': { // Meditation for Beginners → Indigo Blue
    name: 'Meditation for Beginners',
    baseColor: '#5C6BC0',
    backgroundGradient: ['#C5CAE9', '#5C6BC0', '#3F51B5'],
    primaryButton: '#5C6BC0',
    secondaryButtons: '#9FA8DA',
    progressBarFilled: '#283593',
    progressBarUnfilled: '#C5CAE9',
    titleText: '#1A237E',
    iconColor: '#1A237E',
    breathingCircle: '#5C6BC0',
    innerCircle: '#C5CAE9',
    outerRing: '#9FA8DA',
    containerBackground: createVeryLightShade('#5C6BC0'),
  },
  '10': { // Meditation for Depression → Sand Beige
    name: 'Meditation for Depression',
    baseColor: '#D7CCC8',
    backgroundGradient: ['#EFEBE9', '#D7CCC8', '#BCAAA4'],
    primaryButton: '#D7CCC8',
    secondaryButtons: '#E0E0E0',
    progressBarFilled: '#8D6E63',
    progressBarUnfilled: '#EFEBE9',
    titleText: '#3E2723',
    iconColor: '#3E2723',
    breathingCircle: '#D7CCC8',
    innerCircle: '#EFEBE9',
    outerRing: '#E0E0E0',
    containerBackground: createVeryLightShade('#D7CCC8'),
  },
  '11': { // Meditation for Healing → Olive Green
    name: 'Meditation for Healing',
    baseColor: '#9CCC65',
    backgroundGradient: ['#DCEDC8', '#9CCC65', '#8BC34A'],
    primaryButton: '#9CCC65',
    secondaryButtons: '#C5E1A5',
    progressBarFilled: '#558B2F',
    progressBarUnfilled: '#DCEDC8',
    titleText: '#33691E',
    iconColor: '#33691E',
    breathingCircle: '#9CCC65',
    innerCircle: '#DCEDC8',
    outerRing: '#C5E1A5',
    containerBackground: createVeryLightShade('#9CCC65'),
  },
  '12': { // Meditation for Kids → Peach
    name: 'Meditation for Kids',
    baseColor: '#FF8A65',
    backgroundGradient: ['#FFCCBC', '#FF8A65', '#FF7043'],
    primaryButton: '#FF8A65',
    secondaryButtons: '#FFAB91',
    progressBarFilled: '#D84315',
    progressBarUnfilled: '#FFCCBC',
    titleText: '#BF360C',
    iconColor: '#BF360C',
    breathingCircle: '#FF8A65',
    innerCircle: '#FFCCBC',
    outerRing: '#FFAB91',
    containerBackground: createVeryLightShade('#FF8A65'),
  },
};

// Default theme fallback
export const defaultTheme: TrackTheme = {
  name: 'Default',
  baseColor: '#FFB74D',
  backgroundGradient: ['#FFE0B2', '#FFB74D', '#FF8A65'],
  primaryButton: '#FFB74D',
  secondaryButtons: '#FFD180',
  progressBarFilled: '#F57C00',
  progressBarUnfilled: '#FFE0B2',
  titleText: '#E65100',
  iconColor: '#E65100',
  breathingCircle: '#FFB74D',
  innerCircle: '#FFE0B2',
  outerRing: '#FFD180',
  containerBackground: createVeryLightShade('#FFB74D'),
};

// Hook to get theme based on trackId
export const useTrackTheme = (trackId: string): TrackTheme => {
  return trackThemes[trackId] || defaultTheme;
};
