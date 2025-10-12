import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef } from 'react';
import { Animated, Image, StyleSheet, Text, View } from 'react-native';
import { RootStackParamList } from '../navigation/AppNavigator';
import { colors, spacing, typography } from '../theme/colors';

type SplashScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Splash'>;

// const { width, height } = Dimensions.get('window'); // Available for future use

export default function SplashScreen() {
  const navigation = useNavigation<SplashScreenNavigationProp>();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const textFadeAnim = useRef(new Animated.Value(0)).current;
  
  // Yin-Yang image animation values
  const yinYangRotate = useRef(new Animated.Value(0)).current;
  const yinYangScale = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    // Start main animations sequence
    const startMainAnimations = () => {
      // Phase 1: Initial fade in (0-300ms)
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();

      // Phase 2: Yin-Yang rotation and growth animation (300-2300ms)
      setTimeout(() => {
        Animated.parallel([
          // One full rotation in 2 seconds
          Animated.timing(yinYangRotate, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
          // Growth from 30% to 100% in 2 seconds
          Animated.timing(yinYangScale, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
        ]).start();
      }, 300);

      // Phase 3: Text appears after rotation completes (2300ms)
      setTimeout(() => {
        Animated.timing(textFadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }).start();
      }, 2300);
    };

    startMainAnimations();

    // Navigate to TrackList after 4 seconds
    const timer = setTimeout(() => {
      navigation.replace('TrackList');
    }, 4000);

    return () => clearTimeout(timer);
  }, [navigation, fadeAnim, textFadeAnim, yinYangRotate, yinYangScale]);

  return (
    <LinearGradient
      colors={colors.gradients.splash as [string, string, string]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
          },
        ]}
      >
        {/* Yin-Yang image with circular frame */}
        <Animated.View
          style={[
            styles.yinYangContainer,
            {
              transform: [
                { scale: yinYangScale },
                {
                  rotate: yinYangRotate.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0deg', '360deg'],
                  }),
                },
              ],
            },
          ]}
        >
          <View style={styles.circularFrame}>
            <Image
              source={require('../../assets/images/yin-yang.png')}
              style={styles.yinYangImage}
              resizeMode="contain"
            />
          </View>
        </Animated.View>

        {/* App name and tagline */}
        <Animated.View
          style={[
            styles.textContainer,
            {
              opacity: textFadeAnim,
              transform: [
                {
                  translateY: textFadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [20, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <Text style={styles.appName}>Nirvana</Text>
          <Text style={styles.tagline}>Balance your inner harmony</Text>
        </Animated.View>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  yinYangContainer: {
    width: 200,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  circularFrame: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
  },
  yinYangImage: {
    width: 180,
    height: 180,
    borderRadius: 100,
  },
  textContainer: {
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  appName: {
    ...typography.h1,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.sm,
    fontWeight: '700',
    letterSpacing: 1,
  },
  tagline: {
    ...typography.bodyLarge,
    color: colors.text.secondary,
    textAlign: 'center',
    opacity: 0.9,
    fontStyle: 'italic',
    letterSpacing: 0.5,
  },
});
