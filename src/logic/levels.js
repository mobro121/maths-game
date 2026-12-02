// The three levels from the brief.
// timeLimit is seconds per question. null means no time limit.
export const LEVELS = [
  { number: 0, name: 'Level 0', description: 'No timer', timeLimit: null, colour: '#4CAF50' },
  { number: 1, name: 'Level 1', description: '20 seconds', timeLimit: 20, colour: '#FF9800' },
  { number: 2, name: 'Level 2', description: '10 seconds', timeLimit: 10, colour: '#E53935' },
];

export const QUESTIONS_PER_GAME = 10;
