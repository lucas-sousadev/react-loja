import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="sobre" options={{ title: "Sobre" }} />
      <Tabs.Screen name="agendamento" options={{ title: "Agendamento" }} />
      <Tabs.Screen name="tour" options={{ title: "Tour 360°" }} />
    </Tabs>
  );
}