// The game screen: shows a question, takes the answer from the number pad,
// counts down the timer and keeps the score.
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import NumberPad from '../components/NumberPad';
import { makeQuestion } from '../logic/questions';
import { LEVELS, QUESTIONS_PER_GAME } from '../logic/levels';

export default function GameScreen() {
  // Read which level was picked on the level screen.
  const params = useLocalSearchParams();
  const level = LEVELS[Number(params.level)];

  const [questionNumber, setQuestionNumber] = useState(1);
  const [question, setQuestion] = useState(makeQuestion());
  const [typedAnswer, setTypedAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(level.timeLimit);
  // result is null while answering, then 'correct', 'wrong' or 'timeUp'
  const [result, setResult] = useState(null);

  // Timer
  // This runs every time timeLeft or result changes.
  // Each time, it waits 1 second then takes 1 off timeLeft.
  useEffect(() => {
    if (level.timeLimit === null) return; // Level 0: no timer
    if (result !== null) return; // stop the timer while showing the result

    if (timeLeft === 0) {
      setResult('timeUp');
      return;
    }

    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer); // cancel the wait if we move on early
  }, [timeLeft, result]);

  // Number pad buttons
  function addNumber(number) {
    if (result !== null) return; // can't type while the result is showing
    if (typedAnswer.length < 3) {
      setTypedAnswer(typedAnswer + number);
    }
  }

  function deleteNumber() {
    setTypedAnswer(typedAnswer.slice(0, -1));
  }

  function checkAnswer() {
    if (typedAnswer === '' || result !== null) return;

    if (Number(typedAnswer) === question.answer) {
      setScore(score + 1);
      setResult('correct');
      // TODO (Mo): vibration for a correct answer
    } else {
      setResult('wrong');
      // TODO (Mo): hints - let them try again and show a hint
      // TODO (Mo): vibration for a wrong answer
    }
  }

  // Moving on
  function nextQuestion() {
    if (questionNumber === QUESTIONS_PER_GAME) {
      // Game over: go to results and send the score with it.
      router.replace({
        pathname: '/results',
        params: { score: score, level: level.number },
      });
      return;
    }

    // Reset everything for the next question.
    setQuestionNumber(questionNumber + 1);
    setQuestion(makeQuestion());
    setTypedAnswer('');
    setResult(null);
    setTimeLeft(level.timeLimit);
  }

  // What the owl says
  let message = '';
  if (result === 'correct') {
    message = 'Well done!';
  } else if (result === 'wrong') {
    message = `It was ${question.answer}`;
  } else if (result === 'timeUp') {
    message = `Time's up! It was ${question.answer}`;
  }

  return (
    <View style={styles.screen}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <Text style={styles.topText}>
          Question {questionNumber}/{QUESTIONS_PER_GAME}
        </Text>
        <Text style={styles.topText}>⭐ {score}</Text>
      </View>

      {level.timeLimit !== null && <Text style={styles.timer}>{timeLeft}</Text>}

      {/* The question */}
      <View style={styles.questionBox}>
        <Text style={styles.questionText}>
          {question.a} {question.sign} {question.b} = {typedAnswer === '' ? '?' : typedAnswer}
        </Text>
      </View>

      {/* Number pad while answering, result + Next button after */}
      {result === null ? (
        <NumberPad onNumber={addNumber} onDelete={deleteNumber} onCheck={checkAnswer} />
      ) : (
        <View style={styles.resultArea}>
          <Text style={[styles.message, result === 'correct' ? styles.good : styles.bad]}>{message}</Text>
          <Pressable style={styles.nextButton} onPress={nextQuestion}>
            <Text style={styles.nextText}>Next ▶</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
    gap: 14,
  },
  topBar: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  topText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2D2A4A',
  },
  timer: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#E53935',
  },
  owl: {
    fontSize: 70,
  },
  questionBox: {
    backgroundColor: 'white',
    borderRadius: 24,
    paddingVertical: 20,
    paddingHorizontal: 30,
  },
  questionText: {
    fontSize: 44,
    fontWeight: 'bold',
    color: '#2D2A4A',
  },
  resultArea: {
    alignItems: 'center',
    gap: 20,
    marginTop: 20,
  },
  message: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  good: {
    color: '#2E9E4F',
  },
  bad: {
    color: '#D93838',
  },
  nextButton: {
    backgroundColor: '#5B4BDB',
    paddingVertical: 18,
    paddingHorizontal: 50,
    borderRadius: 30,
  },
  nextText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
});
