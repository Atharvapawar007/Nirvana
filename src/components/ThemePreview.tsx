import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { trackThemes } from '../theme/trackThemes';

// Component to preview all track themes
export const ThemePreview = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Meditation Track Themes Preview</Text>
      {Object.entries(trackThemes).map(([trackId, theme]) => (
        <View key={trackId} style={styles.themeCard}>
          <LinearGradient
            colors={theme.backgroundGradient}
            style={styles.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={[styles.themeName, { color: theme.titleText }]}>
              Track {trackId}: {theme.name}
            </Text>
            
            {/* Color palette preview */}
            <View style={styles.colorPalette}>
              <View style={[styles.colorSwatch, { backgroundColor: theme.primaryButton }]}>
                <Text style={styles.swatchLabel}>Primary</Text>
              </View>
              <View style={[styles.colorSwatch, { backgroundColor: theme.secondaryButtons }]}>
                <Text style={styles.swatchLabel}>Secondary</Text>
              </View>
              <View style={[styles.colorSwatch, { backgroundColor: theme.progressBarFilled }]}>
                <Text style={styles.swatchLabel}>Progress</Text>
              </View>
              <View style={[styles.colorSwatch, { backgroundColor: theme.breathingCircle }]}>
                <Text style={styles.swatchLabel}>Circle</Text>
              </View>
            </View>
            
            {/* Mock UI elements */}
            <View style={styles.mockUI}>
              <View style={[styles.mockButton, { backgroundColor: theme.primaryButton }]}>
                <Ionicons name="play" size={20} color="white" />
              </View>
              <View style={[styles.mockButton, { backgroundColor: theme.secondaryButtons }]}>
                <Ionicons name="play-back" size={16} color={theme.iconColor} />
              </View>
              <View style={[styles.mockButton, { backgroundColor: theme.secondaryButtons }]}>
                <Ionicons name="play-forward" size={16} color={theme.iconColor} />
              </View>
            </View>
            
            {/* Progress bar mock */}
            <View style={[styles.mockProgressBar, { backgroundColor: theme.progressBarUnfilled }]}>
              <View 
                style={[
                  styles.mockProgressFill, 
                  { backgroundColor: theme.progressBarFilled, width: '60%' }
                ]} 
              />
            </View>
          </LinearGradient>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
    fontFamily: 'SF-Pro-Display-Bold',
  },
  themeCard: {
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  gradient: {
    padding: 16,
    minHeight: 120,
  },
  themeName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    fontFamily: 'SF-Pro-Display-Bold',
  },
  colorPalette: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 8,
  },
  colorSwatch: {
    flex: 1,
    height: 30,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  swatchLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: 'white',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
    fontFamily: 'SF-Pro-Display-Bold',
  },
  mockUI: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  mockButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mockProgressBar: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  mockProgressFill: {
    height: '100%',
    borderRadius: 2,
  },
});
