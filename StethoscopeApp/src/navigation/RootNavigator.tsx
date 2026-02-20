import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator from './TabNavigator';
import SettingsScreen from '../screens/SettingsScreen';
import ModuleDetailScreen from '../screens/ModuleDetailScreen';
import SoundDetailScreen from '../screens/SoundDetailScreen';
import { Colors } from '../theme/colors';

export type RootStackParamList = {
  Main: undefined;
  Settings: undefined;
  ModuleDetail: { moduleId: string };
  SoundDetail: { soundId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const sharedHeaderOptions = {
  headerStyle: {
    backgroundColor: Colors.surface,
  },
  headerTitleStyle: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: '700' as const,
  },
  headerTintColor: Colors.primary,
};

export default function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Main"
        component={TabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: 'Settings', ...sharedHeaderOptions }}
      />
      <Stack.Screen
        name="ModuleDetail"
        component={ModuleDetailScreen}
        options={({ route }) => ({
          title: route.params.moduleId
            .split('-')
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
            .join(' '),
          ...sharedHeaderOptions,
        })}
      />
      <Stack.Screen
        name="SoundDetail"
        component={SoundDetailScreen}
        options={{ title: 'Sound Detail', ...sharedHeaderOptions }}
      />
    </Stack.Navigator>
  );
}
