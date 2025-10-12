import { Stack } from 'expo-router';
import React from 'react';


export default function MyProsBoutiquesLayout() {

  return (
    <Stack screenOptions={ {headerShown: false} }>
      <Stack.Screen name="index" initialParams={{searchText: ""}} />
      <Stack.Screen name="showroom"/>
    </Stack>
  );
}