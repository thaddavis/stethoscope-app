import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import LearnScreen from '../screens/LearnScreen';
import ListenScreen from '../screens/ListenScreen';
import QuizScreen from '../screens/QuizScreen';
import SimulateScreen from '../screens/SimulateScreen';
import { Colors } from '../theme/colors';
import type { RootStackParamList } from './RootNavigator';

const Tab = createBottomTabNavigator();

type TabIcon = {
  focused: boolean;
  label: string;
  icon: string;
};

function TabBarIcon({ focused, icon }: TabIcon) {
  return (
    <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.5 }}>{icon}</Text>
  );
}

function SettingsButton() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  return (
    <TouchableOpacity
      style={styles.settingsButton}
      onPress={() => navigation.navigate('Settings')}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
    >
      <Text style={styles.settingsIcon}>⚙️</Text>
    </TouchableOpacity>
  );
}

const TABS = [
  {
    name: 'Learn' as const,
    component: LearnScreen,
    icon: '📖',
    label: 'Learn',
  },
  {
    name: 'Listen' as const,
    component: ListenScreen,
    icon: '🎧',
    label: 'Listen',
  },
  {
    name: 'Quiz' as const,
    component: QuizScreen,
    icon: '✏️',
    label: 'Quiz',
  },
  {
    name: 'Simulate' as const,
    component: SimulateScreen,
    icon: '🏥',
    label: 'Simulate',
  },
];

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: Colors.tabActive,
        tabBarInactiveTintColor: Colors.tabInactive,
        tabBarStyle: {
          backgroundColor: Colors.tabBackground,
          borderTopColor: Colors.border,
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
          paddingTop: 4,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
        headerStyle: {
          backgroundColor: Colors.surface,
          borderBottomColor: Colors.border,
          borderBottomWidth: 1,
        },
        headerTitleStyle: {
          color: Colors.text,
          fontSize: 18,
          fontWeight: '700',
        },
        headerRight: () => <SettingsButton />,
      }}
    >
      {TABS.map((tab) => (
        <Tab.Screen
          key={tab.name}
          name={tab.name}
          component={tab.component}
          options={{
            tabBarIcon: ({ focused }) => (
              <TabBarIcon focused={focused} icon={tab.icon} label={tab.label} />
            ),
          }}
        />
      ))}
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  settingsButton: {
    marginRight: 16,
  },
  settingsIcon: {
    fontSize: 22,
  },
});
