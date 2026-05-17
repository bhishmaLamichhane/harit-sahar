import { Tabs } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

function TabIcon({
  name, color, focused,
}: { name: IconName; color: string; focused: boolean }) {
  return (
    <View style={[ti.wrap, focused && ti.wrapActive]}>
      <Ionicons name={name} size={focused ? 22 : 20} color={color} />
    </View>
  );
}

const ti = StyleSheet.create({
  wrap: {
    width: 40, height: 28, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center',
  },
  wrapActive: {
    backgroundColor: '#E8F5EE',
  },
});

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#2D6A4F',
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarStyle: {
          borderTopWidth: 0,
          backgroundColor: '#fff',
          paddingBottom: 8,
          paddingTop: 6,
          height: 68,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.06,
          shadowRadius: 16,
          elevation: 12,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '700',
          marginTop: 2,
        },
        tabBarItemStyle: {
          paddingTop: 4,
        },
        headerStyle: {
          backgroundColor: '#1B4332',
          shadowColor: 'transparent',
          elevation: 0,
        },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '800', fontSize: 17, letterSpacing: 0.2 },
        headerShadowVisible: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerTitle: '🌿  Harit Sahar',
          tabBarIcon: ({ color, focused }) =>
            <TabIcon name={focused ? 'home' : 'home-outline'} color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="pickup"
        options={{
          title: 'Pickup',
          headerTitle: 'Request Pickup',
          tabBarIcon: ({ color, focused }) =>
            <TabIcon name={focused ? 'add-circle' : 'add-circle-outline'} color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="rewards"
        options={{
          title: 'Rewards',
          headerTitle: '🌟  My Rewards',
          tabBarIcon: ({ color, focused }) =>
            <TabIcon name={focused ? 'star' : 'star-outline'} color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          headerTitle: 'My Profile',
          tabBarIcon: ({ color, focused }) =>
            <TabIcon name={focused ? 'person-circle' : 'person-circle-outline'} color={color} focused={focused} />,
        }}
      />
    </Tabs>
  );
}
