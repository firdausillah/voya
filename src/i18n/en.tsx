import { Link } from 'react-router-dom'
import Ext from '../components/Ext'
import Icon from '../components/Icon'
import { RoleList } from '../games/werewolf/parts'
import werewolf from './werewolf.en'
import dermaga from './dermaga.en'
import hotSeat from './hotseat.en'
import truthDare from './truthdare.en'
import stowaway from './stowaway.en'
import type { Dict } from '.'

/** English dictionary. Must have exactly the same keys as id.tsx (checked by TypeScript). */
const en: Dict = {
  langName: { id: 'Bahasa Indonesia', en: 'English' },
  langShort: { id: 'ID', en: 'EN' },

  nav: {
    game: 'Games',
    settings: 'Settings',
    guide: 'Guide',
    keyMissing: 'API key not set',
    uiLang: 'Display language',
  },

  common: {
    close: 'Close',
    back: 'Back',
  },

  home: {
    eyebrow: 'A journey of discovery',
    lead: 'Warm, supportive speaking activities. Pick a game for your class today.',
    heroAlt: 'VOYA mascot, a sea turtle with a backpack shell, waving',
    keyTitle: 'API key not set.',
    keyBody: 'You can still play with the offline themes, but AI features need an API key.',
    keySettings: 'Add it in Settings',
    keyGuide: 'Read the guide',
    start: 'Start',
    soon: 'Coming soon',
    gamesTitle: 'Where shall we sail today?',
    gamesLead: 'Pick a game, then get your class talking.',
    filters: { all: 'All', shared: 'One screen', phones: 'Everyone uses a phone' },
    joinTitle: 'Got a game code?',
    joinButton: 'Join',
    joinLabel: '4-digit code',
    joinWhich: 'This code exists in two games. Pick yours:',
    games: {
      dermaga: 'A warm-up in pairs. The app gives a conversation question and a timer, then players change partners every round.',
      islandHopping: 'Sail from island to island while building a story together. Each player adds one sentence using the word that appears.',
      changeCourse: 'Act out a funny situation. When the bell rings, the player changes what they just said, then the story goes on.',
      werewolf: 'Find the werewolf hiding among the villagers. Everyone gets a secret role on their phone, then talks and accuses.',
      describeIt: 'Describe an object without saying its name.',
      wouldYouRather: 'Pick one of two options, then explain your reason.',
      hotSeat: 'One player becomes a surprise expert on a talk show. The host and the audience take turns asking questions.',
      truthDare: 'Choose truth or dare, then speak in front of the class. Also great for the loser of another game.',
      stowaway: 'The whole crew shares a secret word, except the stowaway. Give clues, discuss, then vote on your phones.',
    },
  },

  notFound: {
    title: "This island isn't on the map yet",
    lead: "The page you're looking for doesn't exist.",
    back: 'Back to menu',
  },

  timer: {
    done: "Time's up!",
    pause: 'Pause',
    resume: 'Resume',
    reset: 'Restart timer',
  },

  settings: {
    title: 'Settings',
    lead: (
      <>
        The API keys here are shared by <strong>all games</strong>. Keys are stored only in this browser and sent
        directly to Google, Groq, Pixabay, or Pexels. No key yet? <Link to="/panduan">Follow the guide</Link>.
      </>
    ),
    langTitle: 'Display language',
    langDesc: 'Language for menus and buttons. The practice language is chosen inside each game.',
    required: 'required',
    optional: 'optional',
    pastePlaceholder: 'Paste your API key here',
    show: 'Show',
    hide: 'Hide',
    testing: 'Checking…',
    aiConnected: (name: string, model: string) => `${name} connected! (model: ${model})`,
    imgConnected: (n: number) => `Connected (${n} images found)`,
    confirmReset: 'Remove all API keys from this browser?',
    aiMain: 'Main AI (Google Gemini)',
    aiMainDesc: 'Fill in at least one AI. If both are set, Groq is used automatically when Gemini is busy.',
    geminiHint: 'Used for theme ideas, word lists, translations, and hints.',
    model: 'Model',
    geminiModelHint: (model: string) => (
      <>
        Keep <code>{model}</code> unless you know another model name you want to use.
      </>
    ),
    testConnection: 'Test connection',
    aiBackup: 'Backup AI (Groq)',
    aiBackupDesc: 'Very fast and free. Used automatically when Gemini is busy, or as the main AI if Gemini is empty.',
    groqHint: 'Recommended so the game never stops when Gemini servers are full.',
    groqModelHint: (model: string) => (
      <>
        Keep <code>{model}</code>. If that model is unavailable, the app tries other models.
      </>
    ),
    images: 'Images',
    imagesDesc: 'Fill in at least one. Pixabay is searched first, Pexels is the backup. Without an image key, the game still works with word cards only.',
    pixabayHint: 'Main source: photos and illustrations (great for fantasy themes).',
    pexelsHint: 'Backup: high-quality photos.',
    testProvider: (name: string) => `Test ${name}`,
    save: 'Save',
    saved: 'Saved!',
    clearAll: 'Remove all keys',
  },

  errors: {
    aiTimeout: (name: string) => `${name} took too long to answer.`,
    aiOffline: (name: string) => `Can't reach ${name}. Check your internet connection.`,
    aiEmpty: (name: string) => `${name} returned no answer.`,
    aiUnreadable: (name: string) => `${name}'s answer couldn't be read.`,
    aiInvalidKey: (name: string) => `The ${name} API key is not valid. Check it again in Settings.`,
    aiQuota: (name: string) => `${name}'s free quota is used up or there are too many requests. Wait a moment and try again.`,
    aiModelMissing: (name: string) => `${name} model not found. Clear the "Model" field in Settings to use the default model.`,
    aiForbidden: (name: string) => `Access to ${name} was denied. Make sure the API key is active.`,
    aiBusy: (name: string) => `${name} servers are busy. Try again in a moment.`,
    aiFailedStatus: (name: string, status: number) => `Request to ${name} failed (${status}).`,
    aiNoKey: 'No AI API key yet. Open Settings first.',
    aiFailed: 'The AI request failed.',
    testMismatch: 'Unexpected test answer.',
    testFailed: 'Connection test failed.',
    imgInvalidKey: (name: string) => `The ${name} API key is not valid.`,
    imgQuota: (name: string) => `${name} quota is used up. Wait a moment.`,
    imgFailed: (name: string, status: number) => `${name} failed (${status}).`,
    noWords: "The AI didn't return any words. Try again or use an offline theme.",
    noMoreWords: "The AI didn't return extra words. Try again.",
    noScenes: "The AI didn't return a playable scene. Try again.",
  },

  pos: {
    noun: 'noun',
    verb: 'verb',
    adjective: 'adjective',
    adverb: 'adverb',
    pronoun: 'pronoun',
    preposition: 'preposition',
    conjunction: 'conjunction',
    interjection: 'interjection',
  },

  island: {
    name: 'Island Hopping',
    loading: ['Charting the voyage…', 'Picking the word islands…', 'Writing hints and translations…', 'Almost ready to sail!'],

    setup: {
      step: (n: number) => `Step ${n} of 2`,
      lead: "Let's get your voyage ready!",
      target: 'Practice language',
      targetDesc: 'Words, the story, and hints appear in this language. Translations use the other one.',
      targets: {
        en: { label: 'English', desc: 'For Indonesian speakers learning English' },
        id: { label: 'Bahasa Indonesia', desc: 'For English speakers learning Indonesian (BIPA)' },
      },
      players: 'Number of players',
      minus: 'Fewer',
      plus: 'More',
      rounds: 'Rounds',
      roundsDesc: 'How many turns each player gets.',
      roundChip: (r: number) => `${r}× round${r > 1 ? 's' : ''}`,
      maxWords: (max: number) => `At most ${max} words per game`,
      words: (n: number) => `${n} words`,
      planDetail: (players: number, rounds: number) => (
        <>
          {players} players × {rounds} rounds · each player gets <strong>{rounds} turn{rounds > 1 ? 's' : ''}</strong>
        </>
      ),
      raised: (min: number) => `Rounds were raised automatically so the story has at least ${min} words.`,
      lowered: (max: number) => `Rounds were capped so a game has no more than ${max} words.`,
      level: 'Learner level',
      levels: {
        beginner: 'Everyday words, short sentences',
        intermediate: 'Wider vocabulary, compound sentences',
        advanced: 'Rich vocabulary, more complex expressions',
      },
      timer: 'Timer per turn',
      timerOn: 'Use a timer',
      timerOff: 'No timer',
      duration: 'Duration',
      minutesUnit: 'minutes',
      seconds: (n: number) => `${n} sec`,
      minutes: (n: number) => `${n} min`,
      next: 'Next: choose a theme',
    },

    theme: {
      title: 'Choose a story theme',
      lead: 'Type your own theme, roll the dice for a random one, or pick an idea.',
      retry: 'You can try again, or play with a ready-made theme below (no AI needed).',
      placeholder: { en: 'Example: Medieval kingdom and a dragon', id: 'Example: Kerajaan kuno dan seekor naga' },
      dice: 'Random theme',
      needAi: (
        <>
          Custom themes need AI. <Link to="/pengaturan">Add an API key</Link> first, or pick a ready-made theme below.
        </>
      ),
      ideas: 'Ideas from AI',
      moreIdeas: 'More ideas',
      offline: 'Ready-made themes (no AI)',
      offlineDesc: (n: number) => `Playable right away, even without AI. Each theme has ${n} words.`,
      offlineShort: (total: number, players: number, rounds: number, n: number) => (
        <>
          Your game needs <strong>{total} words</strong> ({players} players × {rounds} rounds), but offline themes only
          have {n} words. Some players won't get the same number of turns. Use an AI theme for a perfect fit.
        </>
      ),
      back: 'Back',
      start: 'Set sail',
    },

    intro: {
      pill: 'Opening Story',
      desc: 'The moderator reads this opening first. Every player sentence continues this story.',
      changeTheme: 'Change theme',
      startFirst: "Start Player 1's turn",
    },

    context: {
      hero: 'Hero',
      place: 'Place',
      goal: 'Goal',
      showTranslation: 'Show translation',
      hideTranslation: 'Hide translation',
    },

    play: {
      progress: (island: number, islands: number, word: number, words: number) => `Island ${island}/${islands} · Word ${word}/${words}`,
      turn: (player: number) => (
        <>
          <strong>Player {player}'s</strong> turn
        </>
      ),
      lastWord: 'Last word!',
      lastWordMore: 'Wrap up the story with a great ending, or add one more round.',
      lastWordEnd: 'Wrap up the story with a great ending!',
      searchingImage: 'Finding a picture…',
      imageNotFound: 'No picture found',
      specialWord: 'special word · no picture',
      hint: 'Hint',
      searching: 'Searching…',
      changeImage: 'Change picture',
      showImage: 'Show picture',
      opening: 'Opening',
      hideMeaning: 'Hide meaning',
      showMeaning: 'Show meaning',
      finish: 'Finish',
      next: 'Next',
      makingWords: 'Making words…',
      addRound: 'Add 1 round',
      recap: 'See recap',
      hintFor: 'Hint:',
      example: 'Example sentence',
      startWith: 'Try starting with…',
      tip: "Tip: connect it to the previous player's sentence so the story flows!",
    },

    recap: {
      title: 'Voyage complete!',
      summary: (n: number, concrete: number, special: number) => `${n} words · ${concrete} objects, ${special} special words`,
      retell: 'Now try retelling the whole story from the start using these words!',
      opening: 'Opening',
      player: (n: number) => `Player ${n}`,
      menu: 'Menu',
      newTheme: 'New theme',
      replay: 'Play again (same theme)',
    },
  },

  changeCourse: {
    name: 'Change Course',
    loading: ['Setting the stage…', 'Looking for a strange problem…', 'Handing out roles…', 'Almost showtime!'],
    setup: {
      lead: 'A short role-play in a funny situation. When the bell rings, the last thing said must change!',
      howTo: [
        'The app gives you a place, a problem, and roles.',
        'Players talk to each other in character.',
        'The bell rings: the player changes what they just said, then the story goes on.',
      ],
      retry: 'Try again, or pick a ready-made scene below.',
      players: 'Players on stage',
      playersDesc: 'How many perform together, not the whole class. The number of characters follows this.',
      bellRule: {
        beginner: 'When the bell rings, the player changes one word.',
        intermediate: 'When the bell rings, the player changes the whole sentence.',
        advanced: 'When the bell rings, the player changes the sentence or the emotion.',
      },
      timer: 'Timer per scene',
      theme: 'Scenes from AI',
      themeDesc: 'Type a theme, or leave it empty for a surprise.',
      placeholder: { en: 'Example: At the airport', id: 'Example: Di bandara' },
      needAi: (
        <>
          New scenes on your own theme need AI. <Link to="/pengaturan">Add an API key</Link> first, or use a ready-made
          scene below.
        </>
      ),
      offline: 'Ready-made scenes (no AI)',
      offlineDesc: 'Click one to start right away.',
      start: 'Create scenes',
      startOffline: 'Start with a random scene',
    },
    scene: {
      pill: 'The scene',
      lead: 'Read the scene aloud, then hand out the roles. Player A speaks first.',
      opening: 'Player A starts with…',
      vocab: 'Helpful words',
      back: 'Game setup',
      another: 'Another scene',
      play: 'Start the scene',
    },
    play: {
      bell: 'BELL!',
      bellKey: 'Click or press Space',
      wrapUp: 'Find an ending!',
      help: 'Help',
      helpTitle: 'You could say…',
      helpIdeas: 'Use a line as it is, or change it',
      moreIdeas: 'More ideas',
      finish: 'Finish',
      newScene: 'New scene',
    },
  },

  werewolf,

  dermaga,

  hotSeat,
  truthDare,
  stowaway,

  guide: {
    title: 'Moderator Guide',
    body: (
      <>
        <p className="lead">
          This app uses a few free services. Create each API key once, then paste it in{' '}
          <Link to="/pengaturan">Settings</Link>. Every step below is free and needs no credit card.
        </p>

        <section className="card guide">
          <h2>
            <span className="step-num">1</span> Gemini API key <em className="req">main</em>
          </h2>
          <p className="muted">For AI: theme ideas, word lists, translations, and hints.</p>
          <ol>
            <li>
              Open <Ext href="https://aistudio.google.com/apikey">Google AI Studio</Ext> and sign in with a Google account.
            </li>
            <li>If asked, accept the Google AI Studio terms of service.</li>
            <li>
              Click <strong>Create API key</strong>. Choose an existing project, or let Google create a new one.
            </li>
            <li>
              Copy the key that appears (it usually starts with <code>AIza…</code>).
            </li>
            <li>
              Paste it into the <strong>Gemini API key</strong> field in Settings, then click{' '}
              <strong>Test connection</strong>.
            </li>
          </ol>
          <p className="tip">
            <Icon name="bulb" /> The free tier limits requests per minute and per day. One Island Hopping game needs only
            1–2 requests, so it's safe for class use.
          </p>
        </section>

        <section className="card guide">
          <h2>
            <span className="step-num">2</span> Groq API key <em className="opt">highly recommended</em>
          </h2>
          <p className="muted">
            A very fast backup AI. Used automatically when Gemini servers are full, so your class game never stops.
          </p>
          <ol>
            <li>
              Open <Ext href="https://console.groq.com/keys">Groq Console</Ext> and sign in (Google or GitHub works).
            </li>
            <li>
              Click <strong>Create API Key</strong>, give it any name (e.g. "voya"), then click <strong>Submit</strong>.
            </li>
            <li>
              Copy the key (it starts with <code>gsk_…</code>). It is shown only once, so copy it right away.
            </li>
            <li>
              Paste it into the <strong>Groq API key</strong> field in Settings, then click <strong>Test connection</strong>.
            </li>
          </ol>
          <p className="tip">
            <Icon name="bulb" /> Groq is not Grok (xAI). This app uses Groq from groq.com.
          </p>
        </section>

        <section className="card guide">
          <h2>
            <span className="step-num">3</span> Pixabay API key <em className="opt">recommended</em>
          </h2>
          <p className="muted">Main image source (photos + illustrations).</p>
          <ol>
            <li>
              Create a free account at <Ext href="https://pixabay.com/accounts/register/">Pixabay</Ext>, then confirm your
              email.
            </li>
            <li>
              While signed in, open the <Ext href="https://pixabay.com/api/docs/">API documentation page</Ext>.
            </li>
            <li>
              Scroll to <strong>Parameters</strong>. Your API key is shown in the <code>key</code> row (green highlight).
            </li>
            <li>Copy it and paste it into the Pixabay field in Settings.</li>
          </ol>
        </section>

        <section className="card guide">
          <h2>
            <span className="step-num">4</span> Pexels API key <em className="opt">optional</em>
          </h2>
          <p className="muted">Backup when Pixabay can't find a matching picture.</p>
          <ol>
            <li>
              Create a free account at <Ext href="https://www.pexels.com/join/">Pexels</Ext>.
            </li>
            <li>
              Open <Ext href="https://www.pexels.com/api/">Pexels API</Ext> and click <strong>Get Started</strong> /{' '}
              <strong>Your API Key</strong>.
            </li>
            <li>Fill in the short form (app name & purpose, e.g. "VOYA speaking game"), then submit.</li>
            <li>Copy the API key and paste it into the Pexels field in Settings.</li>
          </ol>
        </section>

        <section className="card guide">
          <h2>
            <Icon name="lock" /> Keeping keys safe
          </h2>
          <ul>
            <li>Keys are stored only in the browser you're using now, never on the app's server.</li>
            <li>Don't share your keys or save them on public computers.</li>
            <li>
              On a school or shared computer, click <strong>Remove all keys</strong> in Settings when you're done.
            </li>
            <li>If a key leaks, delete it on the provider's site and create a new one.</li>
          </ul>
        </section>

        <section className="card guide">
          <h2>
            <Icon name="link" /> How to play Island Hopping
          </h2>
          <ol>
            <li>
              Choose the <strong>practice language</strong>: English (for Indonesian speakers) or Bahasa Indonesia (for
              English speakers / BIPA).
            </li>
            <li>Set the number of players, the level, and an optional timer.</li>
            <li>
              Choose a theme: type your own, click <Icon name="dice" /> for a random one, or pick an AI idea.
            </li>
            <li>
              Click Start. First read the <strong>Opening Story</strong> aloud (hero, place, and problem) so every player
              shares the same context.
            </li>
            <li>Each turn shows one word (with a picture if it's an object). Each round is one island.</li>
            <li>The player on turn makes a sentence that uses the word and continues the story.</li>
            <li>
              Need an idea? Click <Icon name="bulb" /> Hint. Picture not right? Click <Icon name="refresh" /> Change
              picture.
            </li>
            <li>
              Click <Icon name="arrowRight" /> Next for the next player. Keyboard shortcuts: <kbd>→</kbd> or{' '}
              <kbd>Space</kbd> = next, <kbd>H</kbd> = hint, <kbd>P</kbd> = reread the opening.
            </li>
            <li>
              Click <Icon name="flag" /> Finish anytime to see the word recap.
            </li>
          </ol>
        </section>

        <section className="card guide">
          <h2>
            <Icon name="bell" /> How to play Change Course
          </h2>
          <ol>
            <li>
              Set the language, level, timer, and <strong>players on stage</strong> (2–6). Switching pairs or running a
              team battle is up to you.
            </li>
            <li>Type a theme for AI scenes, or click a ready-made scene.</li>
            <li>Read the scene aloud, hand out the roles, then click Start the scene. Player A speaks first.</li>
            <li>
              Ring the <Icon name="bell" /> bell (or press <kbd>Space</kbd>) after an interesting line. The player
              changes that line, then the story goes on. You can ring several times in a row.
            </li>
            <li>
              Someone is stuck? Click <Icon name="bulb" /> Help (or press <kbd>H</kbd>).
            </li>
            <li>The bell is not for correcting grammar. Note mistakes and discuss them after the scene.</li>
          </ol>
        </section>

        <section className="card guide">
          <h2>
            <Icon name="users" /> How to play Dermaga
          </h2>
          <p className="muted">A warm-up at the start of a session. The moderator sets up the pairs in class.</p>
          <ol>
            <li>Choose the language, level, number of rounds, and time. Type a topic if you use the AI.</li>
            <li>
              Read the question aloud, then click <strong>Start chatting</strong>. Partners take turns asking and
              answering.
            </li>
            <li>
              Stuck? Use the suggestions under the question, including <strong>Useful words</strong>. Question not a good fit? Click{' '}
              <strong>Skip</strong>.
            </li>
            <li>When the bell rings, everyone changes partners, then click Next round.</li>
            <li>
              If <strong>retelling</strong> is on, pick one player to retell their partner's answer, then the partner
              confirms it.
            </li>
          </ol>
          <p className="tip">
            <Icon name="bulb" /> Questions that already appeared are left out of later sessions. Want the same questions
            again? Click <strong>Reset memory</strong> in the Dermaga settings.
          </p>
        </section>

        <section className="card guide">
          <h2>
            <Icon name="mic" /> How to play Hot Seat
          </h2>
          <p className="muted">A surprise talk show. The moderator chooses who is the expert and who is the host.</p>
          <ol>
            <li>Choose the language, level, and time per turn. Type your own field if you like.</li>
            <li>
              The host reads the opening line, then click <strong>Start the show</strong>. The host asks 1–2 questions,
              from the samples or their own.
            </li>
            <li>
              Click <strong>Pass to the audience</strong>. The audience takes turns asking until the bell rings.
            </li>
            <li>
              The expert answers with confidence, even if it is made up. The <strong>research findings</strong> on the
              card help.
            </li>
            <li>When the bell rings, change the expert and the host, then click Next expert.</li>
          </ol>
          <p className="tip">
            <Icon name="bulb" /> Like Dermaga, cards that already appeared are left out. Click{' '}
            <strong>Reset memory</strong> in the Hot Seat settings to use them again.
          </p>
        </section>

        <section className="card guide">
          <h2>
            <Icon name="bolt" /> How to play Truth or Dare
          </h2>
          <p className="muted">One person, one card, one minute of speaking. The moderator chooses who comes forward.</p>
          <ol>
            <li>Choose the language, level, and speaking time. Type your own topic if you like.</li>
            <li>
              The player picks <strong>Truth</strong> (an honest story) or <strong>Dare</strong> (a speaking challenge,
              such as selling a pen or being a commentator).
            </li>
            <li>
              Give them a moment to read the sentence starters and useful words, then click <strong>Start</strong>.
            </li>
            <li>When the bell rings, give them a hand, then click Next turn.</li>
          </ol>
          <p className="tip">
            <Icon name="bulb" /> For the loser of another game, open Truth or Dare on a second phone or laptop so the
            main game stays open. If you want to film, ask the speaker first.
          </p>
        </section>

        <section className="card guide">
          <h2>🕵️ How to play Stowaway</h2>
          <p className="muted">4–12 players, each with their own phone. The moderator guides and does not play.</p>
          <ol>
            <li>
              The moderator creates a room and shares the <strong>4-digit code</strong>. Players join on their phones.
            </li>
            <li>
              Click <strong>Deal the words</strong>. The crew all get the same word, the stowaway gets a similar one.
              Nobody knows who the stowaway is, not even the stowaway.
            </li>
            <li>Each player gives a one-sentence clue, without saying the word or repeating an earlier clue.</li>
            <li>Discuss whose clue felt different, then everyone picks one person on their phone.</li>
            <li>
              The player with the most votes leaves and becomes a <strong>witness</strong>: they may ask one question
              in every discussion, but do not vote. After a tie, vote again once.
            </li>
            <li>
              When every stowaway is caught, the last one may guess the crew&apos;s word. A right guess means the
              stowaway wins. Stowaways also win when they equal the crew in number.
            </li>
          </ol>
          <p className="tip">
            <Icon name="bulb" /> The moderator screen is safe to project. Did someone leave in the middle of the game?
            Click the cross next to their name.
          </p>
        </section>

        <section className="card guide">
          <h2>🐺 How to play Werewolf</h2>
          <p className="muted">Every player uses their own phone. The host guides the game and does not play.</p>
          <ol>
            <li>
              The host chooses <strong>Create a room</strong>, sets up the game and the story mood (Funny or Mystery), then shares the{' '}
              <strong>4-digit code</strong>.
            </li>
            <li>Players open VOYA on their phones and enter the code and a name. The host can add players without a phone.</li>
            <li>
              Open the <strong>Class screen</strong> for the projector. The host's own screen is secret, so don't mirror
              it.
            </li>
            <li>
              Click <strong>Deal the roles</strong>. Players hold the button on their phone to see their role.
            </li>
            <li>
              <strong>Night:</strong> everyone closes their eyes. The host calls each role, players answer by pointing,
              then the host marks who becomes a ghost.
            </li>
            <li>
              <strong>Morning:</strong> a story is read aloud. Players who become <strong>ghosts</strong> read the next stories from their own phones.
            </li>
            <li>
              <strong>Day:</strong> everyone discusses, then votes by raising hands. The host marks who leaves.
            </li>
            <li>Repeat until someone wins. The app tells the host, and the host announces it.</li>
          </ol>
          <p className="tip">
            <Icon name="bulb" /> Hard to hear the story? Players can tap <strong>See the text</strong> on their own phones.
            Marked the wrong person? Click <strong>Undo</strong>. With more than 15 people, two
            groups with two hosts are often more fun because everyone speaks more.
          </p>
          <h3>All roles</h3>
          <RoleList />
        </section>
      </>
    ),
  },
}

export default en
