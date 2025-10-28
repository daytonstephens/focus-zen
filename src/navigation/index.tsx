import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/HomeScreen";
import PauseScreen from "../screens/PauseScreen";
import ReflectionScreen from "../screens/ReflectionScreen";

export type RootStackParamList = {
  Home: undefined;
  Pause: undefined;
  Reflection: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Pause" component={PauseScreen} />
      <Stack.Screen name="Reflection" component={ReflectionScreen} />
    </Stack.Navigator>
  );
}