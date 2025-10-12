import { appMainColor } from '@/assets/constants';
import { Stack } from 'expo-router';
import React from 'react';


export default function AutresLayout() {

  return (
    <Stack screenOptions={() => ({
        headerShown: true,
        headerTitle: "Partage & Intégration",
        headerTitleStyle: {
          fontSize: 26,
          fontFamily: "OpenSansBold"
        },
        headerStyle: {
          backgroundColor: appMainColor,
        },
      })}>
      <Stack.Screen name="home"/>
    </Stack>
  );
}