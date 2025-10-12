import { colors } from '@/src/theme/colors';
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';

// Import screens
import PlayerScreen from '@/src/screens/PlayerScreen';
import SplashScreen from '@/src/screens/SplashScreen';
import TrackListScreen from '@/src/screens/TrackListScreen';

export type RootStackParamList = {
  Splash: undefined;
  TrackList: undefined;
  Player: { trackId: string; trackName: string };
};

const Stack = createStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: colors.primary[50] },
        gestureEnabled: false,
      }}
    >
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen 
        name="TrackList" 
        component={TrackListScreen}
        options={{
          gestureEnabled: false,
        }}
      />
      <Stack.Screen 
        name="Player" 
        component={PlayerScreen}
        options={{
          gestureEnabled: true,
          cardStyleInterpolator: ({ current, layouts }) => {
            return {
              cardStyle: {
                transform: [
                  {
                    translateX: current.progress.interpolate({
                      inputRange: [0, 1],
                      outputRange: [layouts.screen.width, 0],
                    }),
                  },
                ],
              },
            };
          },
        }}
      />
    </Stack.Navigator>
  );
}
