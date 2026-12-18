import{Stack}from 'expo-router';

export default function Layout(){
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{headerShown: false}}/>
      <Stack.Screen name="activites/[id]" options={{title: "Détail de l'activité" }}/>
    </Stack>
  );
}
