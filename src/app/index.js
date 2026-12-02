// Home screen: the mascot, the app name and a Play button.
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

export default function HomeScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Mohamed's fun maths game</Text>
      <Text style={styles.subtitle}>Let's do some sums!</Text>

      <Pressable style={styles.playButton} onPress={() => router.push('/levels')}>
        <Text style={styles.playText}>Play ▶</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  mascot: {
    fontSize: 120,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#5B4BDB',
  },
  subtitle: {
    fontSize: 24,
    color: '#6B6889',
  },
  playButton: {
    marginTop: 24,
    backgroundColor: '#5B4BDB',
    paddingVertical: 20,
    paddingHorizontal: 60,
    borderRadius: 30,
  },
  playText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
  },
});
