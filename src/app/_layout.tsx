
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: 'ŠolskiPlaner' }}
      />
      <Stack.Screen
        name="obveznosti"
        options={{ title: 'Moje obveznosti' }}
      />
    </Stack>
  );
}
