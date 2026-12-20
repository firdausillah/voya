import type hotSeatId from './hotseat.id'

/** Hot Seat texts (English). Must have the same keys as hotseat.id.ts. */
const hotSeatEn: typeof hotSeatId = {
  name: 'Hot Seat',
  lead: 'One player becomes a surprise expert on a talk show. The host asks questions, then the audience joins in.',
  howTo: [
    'Choose one expert and one host.',
    'The host opens the show and asks 1–2 questions, then passes it to the audience.',
    'The expert answers with confidence, even if the answers are made up. When the bell rings, change experts.',
  ],
  loading: ['Setting up the stage…', 'Finding the strangest experts…', 'Writing research findings…', 'Almost on air!'],
  noCards: 'The AI did not return any expert cards. Try again or use the ready-made cards.',

  setup: {
    duration: 'Time per turn',
    durationDesc: 'One timer for the whole turn, from the host to the audience questions.',
    minutes: (n: number) => `${n} min`,
    field: 'Your own field',
    fieldDesc: 'Type a field if you like, for example one that fits your lesson. Leave it empty to let the AI pick fields for the level.',
    fieldNoAi:
      'Type a field if you like. Without an API key, the card only has a title and general questions. Leave it empty to use the ready-made cards.',
    placeholder: { en: 'Example: Recycling', id: 'Example: Sampah plastik' },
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

  turn: {
    progress: (n: number) => `Turn ${n}`,
    guest: "Today's guest",
    host: 'Host',
    hostQuestions: 'Sample questions (pick 1–2)',
    audience: 'Audience questions',
    audienceDesc: 'The audience takes turns asking. Not sure what to ask? Use these ideas.',
    findings: 'Research findings',
    starters: 'The expert can answer with',
    begin: 'Start the show',
    pause: 'Pause',
    resume: 'Resume',
    addMinute: '+1 minute',
    toAudience: 'Pass to the audience',
    backToHost: 'Back to the host',
    skip: 'Change card',
    timeUp: "Time's up!",
    nextExpert: 'Change experts',
    next: 'Next expert',
    finish: 'Finish',
    wrapped: 'All ready-made cards have appeared before, so they start again from the beginning.',
  },

  done: {
    title: "That's a wrap!",
    lead: 'Thank you to our experts and our audience.',
    again: 'New session',
    menu: 'Menu',
  },
}

export default hotSeatEn
