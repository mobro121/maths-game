// Results screen: shows the score and some stars, then lets them play again.
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { QUESTIONS_PER_GAME } from '../logic/levels';

export default function ResultsScreen() {
  const params = useLocalSearchParams();
  const score = Number(params.score);

  // Pick stars and a message based on the score.
  let stars = '⭐';
  let message = 'Good try! Keep practising!';
  if (score === QUESTIONS_PER_GAME) {
    stars = '⭐⭐⭐';
    message = 'Perfect! You are a Maths Star!';
  } else if (score >= 7) {
    stars = '⭐⭐';
    message = 'Great work!';
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.stars}>{stars}</Text>
      <Text style={styles.score}>
        {score} / {QUESTIONS_PER_GAME}
      </Text>
      <Text style={styles.message}>{message}</Text>

      <Pressable
        style={styles.button}
        onPress={() => router.replace({ pathname: '/game', params: { level: params.level } })}
      >
        <Text style={styles.buttonText}>Play again</Text>
      </Pressable>

      <Pressable style={[styles.button, styles.secondButton]} onPress={() => router.replace('/levels')}>
        <Text style={styles.buttonText}>Change level</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 18,
    padding: 24,
  },
  stars: {
    fontSize: 60,
  },
  score: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#5B4BDB',
  },
  message: {
    fontSize: 26,
    color: '#2D2A4A',
    textAlign: 'center',
  },
  button: {
    width: 280,
    alignItems: 'center',
    backgroundColor: '#5B4BDB',
    paddingVertical: 18,
    borderRadius: 30,
  },
  secondButton: {
    backgroundColor: '#FF9800',
  },
  buttonText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: 'white',
  },
});
