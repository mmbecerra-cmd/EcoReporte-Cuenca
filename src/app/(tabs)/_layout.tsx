import { Tabs } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Colores } from '@/constants/colores';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: Colores.primario,
      tabBarInactiveTintColor: Colores.textoSuave,
      tabBarStyle: styles.bar,
      tabBarItemStyle: styles.item,
      tabBarLabelStyle: styles.label,
    }}>
      <Tabs.Screen name="index" options={{ title: 'Reportes', tabBarIcon: ({ focused }) => <View style={[styles.iconWrap, focused && styles.iconWrapActive]}><Text style={styles.icon}>📋</Text></View> }} />
      <Tabs.Screen name="perfil" options={{ title: 'Mi perfil', tabBarIcon: ({ focused }) => <View style={[styles.iconWrap, focused && styles.iconWrapActive]}><Text style={styles.icon}>👤</Text></View> }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: '#FFFFFF',
    borderTopColor: '#E2EAE4',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderTopWidth: 1,
    elevation: 12,
    height: 72,
    paddingBottom: 9,
    paddingHorizontal: 22,
    paddingTop: 8,
    shadowColor: '#203D2A',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
  },
  item: { borderRadius: 13, marginHorizontal: 24, paddingTop: 2 },
  label: { fontSize: 11, fontWeight: '700', marginTop: 1 },
  iconWrap: { alignItems: 'center', borderRadius: 10, height: 29, justifyContent: 'center', width: 54 },
  iconWrapActive: { backgroundColor: '#E9F3EB' },
  icon: { fontSize: 16 },
});
