
import { useEffect } from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import Navigation from './src/navigation';
import { appMainColor } from './assets/constants';
import * as Updates from 'expo-updates';

import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';


async function onFetchUpdateAsync() {
    try {
      const update = await Updates.checkForUpdateAsync();

      if (update.isAvailable) {
        await Updates.fetchUpdateAsync();
        await Updates.reloadAsync();
      }
    } catch (error) {
      // You can also add an alert() to see the error message in case of an error when fetching updates.
      console.log(`Error fetching latest ZoneDesPros update: ${error}`);
    }
}




export default function App() {

  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('./assets/fonts/SpaceMono-Regular.ttf'),
  });


  if (!loaded) {
    SplashScreen.preventAutoHideAsync();
  }

  
  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
      onFetchUpdateAsync();
    }
  }, [loaded]);
  
  
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={appMainColor}/>
      <Navigation/>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
