import { seenMemory } from '../../lib/seenMemory'

export { pickFresh, seenTexts } from '../../lib/seenMemory'

/** Ingatan kartu Truth or Dare yang sudah pernah keluar di browser ini. */
export const cardMemory = seenMemory('voya:truthdare:seen')
