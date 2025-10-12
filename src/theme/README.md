# Meditation App Dynamic Theming System

This document explains the dynamic theming system implemented for the meditation track player screens.

## Overview

The app features 13 unique color themes, each associated with a specific meditation track. When a user selects a track, the player screen automatically adapts its color scheme to match the track's theme, creating a cohesive and immersive experience.

## Track-to-Color Mapping

| Track ID | Track Name | Base Color | Theme Description |
|----------|------------|------------|-------------------|
| 1 | Daily Meditation | Soft Orange (#FFB74D) | Warm, energizing orange tones |
| 2 | Meditation for Sleep | Lavender Purple (#BA68C8) | Calming purple hues |
| 3 | Meditation for Stress | Mint Green (#81C784) | Soothing green shades |
| 4 | Start Your Day Meditation | Golden Yellow (#FFD54F) | Bright, uplifting yellow |
| 5 | Self Love Meditation | Rose Pink (#F06292) | Gentle pink tones |
| 6 | Anywhere Meditation | Light Cyan (#80DEEA) | Fresh cyan colors |
| 7 | Meditation for Anger | Coral Red (#E57373) | Warm red tones |
| 8 | Meditation for Anxiety | Ocean Teal (#4DB6AC) | Deep teal colors |
| 9 | Meditation for Beginners | Indigo Blue (#5C6BC0) | Professional blue |
| 10 | Meditation for Depression | Sand Beige (#D7CCC8) | Neutral, grounding tones |
| 11 | Meditation for Healing | Olive Green (#9CCC65) | Natural green shades |
| 12 | Meditation for Kids | Peach (#FF8A65) | Playful, warm peach |

## Color Palette Structure

Each theme includes the following color variations:

### Primary Colors
- **Base Color**: The main theme color
- **Primary Button**: Solid base color for main actions (play/pause)
- **Secondary Buttons**: 20% lighter tint for secondary actions
- **Progress Bar Filled**: 20% darker shade for progress indication
- **Progress Bar Unfilled**: 60-70% lighter tint for background

### Background Elements
- **Background Gradient**: 3-color gradient using light pastel variants
- **Breathing Circle**: Base color for the main animation circle
- **Inner Circle**: Light tint for the inner breathing circle
- **Outer Ring**: Medium tint for the outer ring

### Text & Icons
- **Title Text**: 40% darker shade for optimal readability
- **Icon Color**: Matches title text for consistency

## Implementation

### Theme Hook
```typescript
import { useTrackTheme } from '../theme/trackThemes';

const theme = useTrackTheme(trackId);
```

### Usage in Components
```typescript
// Background gradient
<LinearGradient colors={theme.backgroundGradient} />

// Themed button
<TouchableOpacity style={{ backgroundColor: theme.primaryButton }} />

// Themed text
<Text style={{ color: theme.titleText }} />
```

## Accessibility Considerations

- **Contrast Ratios**: All text colors are calculated to ensure sufficient contrast against their backgrounds
- **Color Blindness**: Themes use distinct hues and saturation levels to remain distinguishable
- **Readability**: Title text uses darker shades (40% darker than base) for optimal readability

## Design Principles

1. **Consistency**: All themes follow the same color calculation formulas
2. **Harmony**: Colors within each theme are mathematically related for visual harmony
3. **Accessibility**: Sufficient contrast ratios for text and interactive elements
4. **Emotional Design**: Each color palette is chosen to evoke the appropriate mood for its meditation type

## File Structure

```
src/theme/
├── trackThemes.ts    # Theme definitions and hook
├── colors.ts         # Base color system
└── README.md         # This documentation
```

## Adding New Themes

To add a new theme:

1. Add a new entry to the `trackThemes` object in `trackThemes.ts`
2. Follow the existing color calculation patterns
3. Ensure accessibility standards are met
4. Test across different screen sizes and orientations

## Testing

Use the `ThemePreview` component to visualize all themes:

```typescript
import { ThemePreview } from '../components/ThemePreview';

// In your app
<ThemePreview />
```

This component displays all 13 themes with their color palettes and mock UI elements for easy comparison and testing.
