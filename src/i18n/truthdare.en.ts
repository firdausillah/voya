import type truthDareId from './truthdare.id'

/** Truth or Dare texts (English). Must have the same keys as truthdare.id.ts. */
const truthDareEn: typeof truthDareId = {
  name: 'Truth or Dare',
  lead: 'Choose truth or dare, then speak in front of the class. Play it on its own, or give it to the loser of another game.',
  howTo: [
    'The moderator chooses who comes forward.',
    'That player picks Truth or Dare, and the card opens.',
    'Click Start and speak until the bell rings. Every dare is done by talking.',
  ],
  loading: ['Shuffling the cards…', 'Finding fun questions…', 'Writing the dares…', 'Almost ready!'],
  noCards: 'The AI did not return any cards. Try again or use the ready-made cards.',

  setup: {
    duration: 'Speaking time',
    durationDesc: 'The time for one card. You can add more while playing.',
    seconds: (n: number) => `${n} seconds`,
    topic: 'Your own topic',
    topicDesc: 'Type a topic if you like, for example one that fits your lesson. Leave it empty to let the AI pick everyday themes.',
    topicNoAi: 'Your own topic needs an API key. Without one, Truth or Dare uses the ready-made cards.',
    placeholder: { en: 'Example: Working from home', id: 'Example: Kerja dari rumah' },
    memory: 'Card memory',
    memoryCount: (n: number) => `${n} cards have already appeared in this browser, so they are left out for now.`,
    memoryEmpty: 'No cards recorded yet.',
    memoryReset: 'Reset memory',
    memoryConfirm: 'Clear the card memory? All cards can appear again.',
    memoryDone: 'Memory has been reset.',
    retry: 'Try again, or use the ready-made cards.',
    startAi: 'Make cards',
    startBank: 'Use ready-made cards',
    start: 'Start',
  },

  pick: {
    progress: (n: number) => `Turn ${n}`,
    title: 'Which one do you choose?',
    truth: 'Tell us honestly',
    dare: 'Take a speaking challenge',
    setup: 'Settings',
    finish: 'Finish',
  },

  card: {
    starters: 'Start with',
    words: 'Useful words',
    begin: 'Start',
    pause: 'Pause',
    resume: 'Continue',
    addTime: '+30 seconds',
    skip: 'Change card',
    timeUp: "Time's up!",
    applause: 'Give them a hand!',
    next: 'Next turn',
    wrapped: 'All ready-made cards of this kind have already appeared, so they start again.',
    aiEmpty: 'The AI cards of this kind have run out, so this is a ready-made card.',
  },
}

export default truthDareEn
