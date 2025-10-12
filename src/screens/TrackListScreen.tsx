import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useState } from 'react';
import {
  Animated,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RootStackParamList } from '../navigation/AppNavigator';
import { borderRadius, spacing, typography } from '../theme/colors';

type TrackListScreenNavigationProp = StackNavigationProp<RootStackParamList, 'TrackList'>;

interface Track {
  id: string;
  name: string;
  duration: string;
  fileName: string;
}

// Actual meditation tracks from assets/audio
const meditationTracks: Track[] = [
  {
    id: '1',
    name: 'Daily Meditation',
    duration: '10:00',
    fileName: '10-Minute_Daily_Meditation.mp3',
  },
  {
    id: '2',
    name: 'Meditation for Anger',
    duration: '10:00',
    fileName: '10-Minute_Meditation_For_Anger.mp3',
  },
  {
    id: '3',
    name: 'Meditation for Anxiety',
    duration: '10:00',
    fileName: '10-Minute_Meditation_For_Anxiety.mp3',
  },
  {
    id: '4',
    name: 'Meditation for Beginners',
    duration: '10:00',
    fileName: '10-Minute_Meditation_For_Beginners.mp3',
  },
  {
    id: '5',
    name: 'Meditation for Depression',
    duration: '10:00',
    fileName: '10-Minute_Meditation_For_Depression.mp3',
  },
  {
    id: '6',
    name: 'Meditation for Healing',
    duration: '10:00',
    fileName: '10-Minute_Meditation_For_Healing.mp3',
  },
  {
    id: '7',
    name: 'Meditation for Kids',
    duration: '10:00',
    fileName: '10-Minute_Meditation_For_Kids.mp3',
  },
  {
    id: '8',
    name: 'Meditation for Sleep',
    duration: '10:00',
    fileName: '10-Minute_Meditation_For_Sleep.mp3',
  },
  {
    id: '9',
    name: 'Meditation for Stress',
    duration: '10:00',
    fileName: '10-Minute_Meditation_For_Stress.mp3',
  },
  {
    id: '10',
    name: 'Start Your Day Meditation',
    duration: '10:00',
    fileName: '10-Minute_Meditation_To_Start_Your_Day.mp3',
  },
  {
    id: '11',
    name: 'Self Love Meditation',
    duration: '15:00',
    fileName: '15-Minute_Meditation_For_Self_Love.mp3',
  },
  {
    id: '12',
    name: 'Anywhere Meditation',
    duration: '5:00',
    fileName: '5-Minute_Meditation_You_Can_Do_Anywhere.mp3',
  },
];

export default function TrackListScreen() {
  const navigation = useNavigation<TrackListScreenNavigationProp>();
  const [tracks] = useState<Track[]>(meditationTracks);
  const [pressedCard, setPressedCard] = useState<string | null>(null);
  const [pressedPlayButton, setPressedPlayButton] = useState<string | null>(null);
  const fadeAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const handleTrackPress = (track: Track) => {
    navigation.navigate('Player', {
      trackId: track.id,
      trackName: track.name,
    });
  };

  const renderTrackItem = ({ item, index }: { item: Track; index: number }) => (
    <Animated.View
      style={[
        styles.trackItemContainer,
        {
          opacity: fadeAnim,
          transform: [
            {
              translateY: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [50, 0],
              }),
            },
          ],
        },
      ]}
    >
      <TouchableOpacity
        style={[
          styles.trackItem,
          pressedCard === item.id && styles.trackItemPressed
        ]}
        onPress={() => handleTrackPress(item)}
        onPressIn={() => setPressedCard(item.id)}
        onPressOut={() => setPressedCard(null)}
        activeOpacity={0.95}
      >
        <View style={styles.trackInfo}>
          <Text style={styles.trackName}>{item.name}</Text>
          <Text style={styles.trackDuration}>{item.duration}</Text>
        </View>
        <TouchableOpacity
          onPress={() => handleTrackPress(item)}
          onPressIn={() => setPressedPlayButton(item.id)}
          onPressOut={() => setPressedPlayButton(null)}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={pressedPlayButton === item.id ? ['#F57C00', '#E91E63'] : ['#FFB74D', '#F06292']}
            style={[
              styles.playButton,
              pressedPlayButton === item.id && styles.playButtonPressed
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Ionicons name="play" size={24} color="#FFFFFF" />
          </LinearGradient>
        </TouchableOpacity>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <LinearGradient
      colors={['#E3F2FD', '#E8F5E9']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
    >
      <SafeAreaView style={styles.safeArea}>
        <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
          <Text style={styles.title}>Meditation Tracks</Text>
          <Text style={styles.subtitle}>Choose your journey to inner peace</Text>
        </Animated.View>

        <FlatList
          data={tracks}
          renderItem={renderTrackItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    alignItems: 'center',
  },
  title: {
    ...typography.h2,
    color: '#212121',
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.body,
    color: '#616161',
    textAlign: 'center',
    opacity: 0.8,
  },
  listContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  trackItemContainer: {
    marginBottom: spacing.md,
  },
  trackItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  trackInfo: {
    flex: 1,
  },
  trackName: {
    ...typography.bodyLarge,
    color: '#333333',
    marginBottom: spacing.xs,
  },
  trackDuration: {
    ...typography.caption,
    color: '#757575',
  },
  playButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FFB74D',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  trackItemPressed: {
    backgroundColor: '#F0F8FF',
    transform: [{ scale: 0.98 }],
  },
  playButtonPressed: {
    transform: [{ scale: 0.95 }],
  },
});
