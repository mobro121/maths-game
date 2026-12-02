// The on-screen number pad. Big buttons so small fingers can press them.
// It doesn't know anything about the game - it just tells the game screen
// which button was pressed, using the three functions passed in as props.
import { Pressable, StyleSheet, Text, View } from 'react-native';

const BUTTONS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'X', '0', '✓'];

export default function NumberPad({ onNumber, onDelete, onCheck }) {
  function handlePress(button) {
    if (button === 'X') {
      onDelete();
    } else if (button === '✓') {
      onCheck();
    } else {
      onNumber(button);
    }
  }

  return (
    <View style={styles.pad}>
      {BUTTONS.map((button) => (
        <Pressable
          key={button}
          onPress={() => handlePress(button)}
          style={[
            styles.button,
            button === '✓' && styles.checkButton,
            button === 'X' && styles.deleteButton,
          ]}
        >
          <Text style={styles.buttonText}>{button}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  pad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    width: 300,
  },
  button: {
    width: 90,
    height: 70,
    borderRadius: 16,
    backgroundColor: '#E8E5FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkButton: {
    backgroundColor: '#8EE4A8',
  },
  deleteButton: {
    backgroundColor: '#FFC9C9',
  },
  buttonText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2D2A4A',
  },
});
