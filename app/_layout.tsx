import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

import { SafeAreaView } from 'react-native-safe-area-context';
import { appMainColor } from '../assets/constants';




export const unstable_settings = {
  anchor: '(tabs)',
};


// Set the animation options. This is optional.
SplashScreen.setOptions({
  duration: 1000,
  fade: true,
});

SplashScreen.preventAutoHideAsync();



export default function RootLayout() {
  const [loaded] = useFonts({
    OpenSansLight: require('../assets/fonts/Open_Sans/static/OpenSans-Light.ttf'),
    OpenSansRegular: require('../assets/fonts/Open_Sans/static/OpenSans-Regular.ttf'),
    OpenSansMedium: require('../assets/fonts/Open_Sans/static/OpenSans-Medium.ttf'),
    OpenSansBold: require('../assets/fonts/Open_Sans/static/OpenSans-Bold.ttf'),
    OpenSansLightItalic: require('../assets/fonts/Open_Sans/static/OpenSans-LightItalic.ttf'),
    OpenSansRegularItalic: require('../assets/fonts/Open_Sans/static/OpenSans-Italic.ttf'),
    OpenSansMediumItalic: require('../assets/fonts/Open_Sans/static/OpenSans-MediumItalic.ttf'),
    OpenSansBoldItalic: require('../assets/fonts/Open_Sans/static/OpenSans-BoldItalic.ttf'),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hide();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: appMainColor}}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar backgroundColor={appMainColor}/>
    </SafeAreaView>
  );
}

