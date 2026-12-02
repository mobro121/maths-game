# Maths Owl

A mental maths game for children aged 5–7 (BTEC Unit 17.2), built with React Native + Expo Router.

## Run it

```bash
npm install
npx expo start        # scan the QR code with Expo Go
```

## How it's laid out

```
src/app/             one file = one screen (Expo Router)
  _layout.js         wraps all screens
  index.js           Home
  levels.js          Level select
  game.js            The game
  results.js         Results
src/components/
  NumberPad.js       on-screen number buttons
src/logic/
  questions.js       makes random questions (1-12, no negatives)
  levels.js          the 3 levels and their time limits
```

## Features still to add (search the code for `TODO (Mo)`)

- [ ] Hints: try again after a wrong answer, with an emoji picture hint
- [ ] Vibration on right/wrong answers (`Vibration` from react-native)
# maths-game
