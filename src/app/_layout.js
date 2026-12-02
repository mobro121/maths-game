// This file wraps every screen in the app.
// Expo Router makes a screen for each file in the src/app folder:
//   index.js   -> Home screen (the first screen)
//   levels.js  -> Level select
//   game.js    -> The game
//   results.js -> Results
import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false, // hide the top bar so it looks like a game
        contentStyle: { backgroundColor: '#FFF8E7' },
      }}
    />
  );
}
