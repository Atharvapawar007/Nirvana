import { Ionicons } from '@expo/vector-icons';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useAudioPlayer } from 'expo-audio';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Animated,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RootStackParamList } from '../navigation/AppNavigator';
import { colors, spacing, typography } from '../theme/colors';
import { useTrackTheme } from '../theme/trackThemes';

type PlayerScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Player'>;
type PlayerScreenRouteProp = RouteProp<RootStackParamList, 'Player'>;

const { width, height } = Dimensions.get('window');

export default function PlayerScreen() {
  const navigation = useNavigation<PlayerScreenNavigationProp>();
  const route = useRoute<PlayerScreenRouteProp>();
  const { trackId, trackName } = route.params;
  const theme = useTrackTheme(trackId);

  // Audio state
  const [audioUri, setAudioUri] = useState<string>('');
  const player = useAudioPlayer(audioUri);
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  // Animation refs
  const breathingAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  

  useEffect(() => {
    // Fade in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();

    // Start breathing animation
    startBreathingAnimation();

    // Load the correct audio file
    loadAudioFile();

    return () => {
      // Cleanup handled by expo-audio
    };
  }, [trackId]);

  const loadAudioFile = () => {
    // Map trackId to actual audio file
    const audioFiles: { [key: string]: any } = {
      '1': require('../../assets/audio/10-Minute_Daily_Meditation.mp3'),
      '2': require('../../assets/audio/10-Minute_Meditation_For_Anger.mp3'),
      '3': require('../../assets/audio/10-Minute_Meditation_For_Anxiety.mp3'),
      '4': require('../../assets/audio/10-Minute_Meditation_For_Beginners.mp3'),
      '5': require('../../assets/audio/10-Minute_Meditation_For_Depression.mp3'),
      '6': require('../../assets/audio/10-Minute_Meditation_For_Healing.mp3'),
      '7': require('../../assets/audio/10-Minute_Meditation_For_Kids.mp3'),
      '8': require('../../assets/audio/10-Minute_Meditation_For_Sleep.mp3'),
      '9': require('../../assets/audio/10-Minute_Meditation_For_Stress.mp3'),
      '10': require('../../assets/audio/10-Minute_Meditation_To_Start_Your_Day.mp3'),
      '11': require('../../assets/audio/15-Minute_Meditation_For_Self_Love.mp3'),
      '12': require('../../assets/audio/5-Minute_Meditation_You_Can_Do_Anywhere.mp3'),
    };

    const audioFile = audioFiles[trackId];
    if (audioFile) {
      setAudioUri(audioFile);
    } else {
      console.error('Audio file not found for trackId:', trackId);
      Alert.alert('Error', 'Audio file not found for track: ' + trackName);
    }
  };

  useEffect(() => {
    if (audioUri) {
      setupAudioPlayer();
    }
  }, [audioUri]);

  const setupAudioPlayer = () => {
    try {
      // Set up player event listeners
      player.addListener('playbackStatusUpdate', (status) => {
        if (status.isLoaded) {
          setPosition((status.currentTime || 0) * 1000); // Convert to milliseconds
          setIsPlaying(status.playing || false);
          setDuration((status.duration || 0) * 1000); // Convert to milliseconds
        }
      });

      // Set initial volume
      player.volume = 0.8;
    } catch (error) {
      console.error('Error setting up audio player:', error);
      Alert.alert('Error', 'Failed to set up audio player: ' + (error as Error).message);
    }
  };

  const startBreathingAnimation = () => {
    if (isPlaying) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(breathingAnim, {
            toValue: 1.2,
            duration: 3000,
            useNativeDriver: true,
          }),
          Animated.timing(breathingAnim, {
            toValue: 1,
            duration: 3000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      // Stop animation and reset to normal size
      breathingAnim.stopAnimation();
      Animated.timing(breathingAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  };

  // Update animation when playing state changes
  useEffect(() => {
    startBreathingAnimation();
  }, [isPlaying]);

  const togglePlayPause = async () => {
    try {
      if (isPlaying) {
        await player.pause();
      } else {
        await player.play();
      }
    } catch (error) {
      console.error('Error toggling playback:', error);
      Alert.alert('Playback Error', 'Failed to play/pause audio: ' + (error as Error).message);
    }
  };

  const handleSeekForward = async () => {
    try {
      if (duration > 0) {
        const currentTimeInSeconds = position / 1000;
        const newTimeInSeconds = Math.min(duration / 1000, currentTimeInSeconds + 5);
        const newTimeInMilliseconds = newTimeInSeconds * 1000;
        
        await player.seekTo(newTimeInSeconds);
      }
    } catch (error) {
      console.error('Error seeking forward:', error);
    }
  };

  const handleSeekBackward = async () => {
    try {
      if (duration > 0) {
        const currentTimeInSeconds = position / 1000;
        const newTimeInSeconds = Math.max(0, currentTimeInSeconds - 5);
        const newTimeInMilliseconds = newTimeInSeconds * 1000;
        
        await player.seekTo(newTimeInSeconds);
      }
    } catch (error) {
      console.error('Error seeking backward:', error);
    }
  };



  const handlePreviousTrack = () => {
    const currentTrackId = parseInt(trackId);
    if (currentTrackId > 1) {
      const prevTrackId = (currentTrackId - 1).toString();
      const trackNames: { [key: string]: string } = {
        '1': 'Daily Meditation',
        '2': 'Meditation for Anger',
        '3': 'Meditation for Anxiety',
        '4': 'Meditation for Beginners',
        '5': 'Meditation for Depression',
        '6': 'Meditation for Healing',
        '7': 'Meditation for Kids',
        '8': 'Meditation for Sleep',
        '9': 'Meditation for Stress',
        '10': 'Start Your Day Meditation',
        '11': 'Self Love Meditation',
        '12': 'Anywhere Meditation',
      };
      navigation.replace('Player', {
        trackId: prevTrackId,
        trackName: trackNames[prevTrackId] || 'Previous Track',
      });
    }
  };

  const handleNextTrack = () => {
    const currentTrackId = parseInt(trackId);
    if (currentTrackId < 12) {
      const nextTrackId = (currentTrackId + 1).toString();
      const trackNames: { [key: string]: string } = {
        '1': 'Daily Meditation',
        '2': 'Meditation for Anger',
        '3': 'Meditation for Anxiety',
        '4': 'Meditation for Beginners',
        '5': 'Meditation for Depression',
        '6': 'Meditation for Healing',
        '7': 'Meditation for Kids',
        '8': 'Meditation for Sleep',
        '9': 'Meditation for Stress',
        '10': 'Start Your Day Meditation',
        '11': 'Self Love Meditation',
        '12': 'Anywhere Meditation',
      };
      navigation.replace('Player', {
        trackId: nextTrackId,
        trackName: trackNames[nextTrackId] || 'Next Track',
      });
    }
  };

  const formatTime = (milliseconds: number) => {
    const minutes = Math.floor(milliseconds / 60000);
    const seconds = Math.floor((milliseconds % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progress = duration > 0 ? position / duration : 0;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <LinearGradient
        colors={theme.backgroundGradient}
        style={styles.container}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <SafeAreaView style={styles.safeArea}>
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="arrow-back" size={24} color={theme.iconColor} />
            </TouchableOpacity>
            <Text style={[styles.trackTitle, { color: theme.titleText }]}>{trackName}</Text>
            <View style={styles.placeholder} />
          </View>

          {/* Breathing Circle Animation */}
          <View style={styles.animationContainer}>
            <Animated.View
              style={[
                styles.breathingCircle,
                {
                  transform: [{ scale: breathingAnim }],
                  backgroundColor: theme.breathingCircle,
                },
              ]}
            >
              <View style={[styles.innerCircle, { backgroundColor: theme.innerCircle }]} />
              <View style={[
                styles.outerRing, 
                { 
                  backgroundColor: theme.outerRing,
                }
              ]} />
            </Animated.View>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressContainer}>
            <Text style={[styles.timeText, { color: theme.titleText }]}>{formatTime(position)}</Text>
            <View style={[styles.progressBar, { backgroundColor: theme.progressBarUnfilled }]}>
              <View
                style={[
                  styles.progressFill,
                  { 
                    width: `${progress * 100}%`,
                    backgroundColor: theme.progressBarFilled,
                  },
                ]}
              />
            </View>
            <Text style={[styles.timeText, { color: theme.titleText }]}>{formatTime(duration)}</Text>
          </View>

          {/* All Controls in Themed Container */}
          <View style={[styles.allControlsContainer, { backgroundColor: theme.containerBackground }]}>
            {/* Main Controls */}
            <View style={styles.controlsContainer}>
              <TouchableOpacity
                style={[
                  styles.button, 
                  { 
                    backgroundColor: theme.secondaryButtons,
                    shadowColor: theme.secondaryButtons,
                  }
                ]}
                onPress={handleSeekBackward}
                activeOpacity={0.7}
              >
                <Ionicons name="play-back" size={24} color={theme.iconColor} />
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.mainButton, 
                  { 
                    backgroundColor: theme.primaryButton,
                    shadowColor: theme.primaryButton,
                  }
                ]}
                onPress={togglePlayPause}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={isPlaying ? 'pause' : 'play'}
                  size={40}
                  color={colors.text.light}
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.button, 
                  { 
                    backgroundColor: theme.secondaryButtons,
                    shadowColor: theme.secondaryButtons,
                  }
                ]}
                onPress={handleSeekForward}
                activeOpacity={0.7}
              >
                <Ionicons name="play-forward" size={24} color={theme.iconColor} />
              </TouchableOpacity>
            </View>

            {/* Additional Controls */}
            <View style={styles.additionalControls}>
              <TouchableOpacity 
                style={[
                  styles.controlButton, 
                  { 
                    backgroundColor: theme.secondaryButtons,
                    shadowColor: theme.secondaryButtons,
                  },
                  parseInt(trackId) <= 1 && styles.disabledButton
                ]} 
                onPress={handlePreviousTrack}
                disabled={parseInt(trackId) <= 1}
              >
                <Ionicons 
                  name="play-skip-back" 
                  size={24} 
                  color={parseInt(trackId) <= 1 ? colors.text.secondary : theme.iconColor} 
                />
              </TouchableOpacity>
              <TouchableOpacity 
                style={[
                  styles.controlButton, 
                  { 
                    backgroundColor: theme.secondaryButtons,
                    shadowColor: theme.secondaryButtons,
                  },
                  parseInt(trackId) >= 12 && styles.disabledButton
                ]} 
                onPress={handleNextTrack}
                disabled={parseInt(trackId) >= 12}
              >
                <Ionicons 
                  name="play-skip-forward" 
                  size={24} 
                  color={parseInt(trackId) >= 12 ? colors.text.secondary : theme.iconColor} 
                />
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>
        </SafeAreaView>
      </LinearGradient>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  trackTitle: {
    ...typography.h3,
    textAlign: 'center',
    flex: 1,
    marginHorizontal: spacing.md,
  },
  placeholder: {
    width: 40,
  },
  animationContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  breathingCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  innerCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    opacity: 0.8,
  },
  outerRing: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    opacity: 0.6,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  timeText: {
    ...typography.caption,
    minWidth: 50,
    textAlign: 'center',
  },
  progressBar: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    marginHorizontal: spacing.md,
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  allControlsContainer: {
    borderRadius: 24,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.xxl,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  controlsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.md,
    gap: spacing.xl,
  },
  button: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  mainButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  additionalControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: spacing.lg,
  },
  disabledButton: {
    opacity: 0.3,
  },
});
