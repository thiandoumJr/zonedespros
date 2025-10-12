import { Stack } from 'expo-router';
import React from 'react';


export default function AllBoutiquesLayout() {

  return (
    <Stack screenOptions={ {headerShown: false} }>
      <Stack.Screen name="map_show" initialParams={{searchText: ""}} />
      <Stack.Screen name="showroom"/>
    </Stack>
  );
}