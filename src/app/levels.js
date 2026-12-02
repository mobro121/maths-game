// Level select screen: one big button for each level.
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { LEVELS } from '../logic/levels';

export default function LevelsScreen() {
  function startLevel(levelNumber) {
    // Go to the game screen and tell it which level was picked.
    router.push({ pathname: '/game', params: { level: levelNumber } });
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Pick a level</Text>

      {LEVELS.map((level) => (
        <Pressable
          key={level.number}
          style={[styles.levelButton, { backgroundColor: level.colour }]}
          onPress={() => startLevel(level.number)}
        >
          <View style={{ width: "100%" }}>
            <Text style={styles.levelName}>{level.name}</Text>
            <Text style={styles.levelDescription}>{level.description}</Text>
          </View>
        </Pressable>
      ))}

      <Pressable onPress={() => router.back()}>
        <Text style={styles.backText}>◀ Back</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    padding: 24,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#2D2A4A',
  },
  levelButton: {
    width: '100%',
    maxWidth: 400,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    padding: 20,
    borderRadius: 24,
  },
  levelEmoji: {
    fontSize: 48,
  },
  levelName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  levelDescription: {
    fontSize: 20,
    color: 'white',
    textAlign: 'center',
  },
  backText: {
    fontSize: 22,
    color: '#6B6889',
    marginTop: 10,
  },
});
