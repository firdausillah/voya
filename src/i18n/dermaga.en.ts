import type dermagaId from './dermaga.id'

/** Dermaga texts (English). Must have the same keys as dermaga.id.ts. */
const dermagaEn: typeof dermagaId = {
  name: 'Dermaga',
  lead: 'A warm-up before setting sail: chat in pairs with a conversation question, then change partners every round.',
  howTo: [
    'The class sits in pairs.',
    'Read the question aloud, then click Start chatting.',
    'When the bell rings, change partners for the next round.',
  ],
  loading: ['Getting the dock ready…', 'Finding fun questions…', 'Writing follow-up questions…', 'Almost ready!'],
  noQuestions: 'The AI did not return any questions. Try again or use the ready-made questions.',

  setup: {
    rounds: 'Rounds',
    roundsDesc: 'One round = one question and one partner.',
    duration: 'Time per round',
    minutes: (n: number) => `${n} min`,
    topic: 'Topic for the AI',
    topicDesc: 'Type a topic if you like, or leave it empty for everyday topics.',
    placeholder: { en: 'Example: Food and cooking', id: 'Example: Makanan dan memasak' },
    needAi: 'An AI topic needs an API key. Without one, Dermaga uses ready-made questions.',
    retell: 'Retell at the end',
    retellOn: 'Use retelling',
    retellOff: 'No retelling',
    retellDesc: "A player retells their partner's answer, then the partner confirms it or adds what was missing.",
    memory: 'Question memory',
    memoryCount: (n: number) => `${n} questions have already appeared in this browser, so they are left out for now.`,
    memoryEmpty: 'No questions recorded yet.',
    memoryReset: 'Reset memory',
    memoryConfirm: 'Clear the question memory? Every question can appear again.',
    memoryDone: 'Memory cleared.',
    retry: 'Try again, or use the ready-made questions.',
    startAi: 'Make questions',
    startBank: 'Use ready-made questions',
    start: 'Start',
  },

  kinds: {
    me: 'About you',
    habit: 'Habits',
    story: 'Experience',
    choice: 'Pick one',
    imagine: 'Imagine',
    opinion: 'Opinion',
  },

  round: {
    progress: (n: number, total: number) => `Round ${n} of ${total}`,
    helpTitle: 'Need some help?',
    helpDesc: "Use these suggestions whenever you need them. You don't have to use all of them.",
    followUps: 'Questions to ask',
    starter: 'Start your answer',
    words: 'Useful words',
    begin: 'Start chatting',
    pause: 'Pause',
    resume: 'Resume',
    addMinute: '+1 minute',
    skip: 'Skip',
    timeUp: "Time's up!",
    switchPartner: 'Change partners',
    next: 'Next round',
    toRetell: 'Go to retelling',
    finish: 'Finish',
    wrapped: 'Every ready-made question has appeared already, so they start over.',
  },

  retell: {
    title: 'Retell',
    lead: "Pick one player. They retell their partner's answer from this round, then the partner confirms it or adds what was missing.",
    roundOf: (n: number) => `Round ${n}`,
    starters: 'Try starting with',
    another: 'Another question',
    finish: 'Finish',
  },

  done: {
    title: 'Warm-up done!',
    lead: 'Your class is ready to set sail.',
    again: 'New session',
    menu: 'Menu',
  },
}

export default dermagaEn
