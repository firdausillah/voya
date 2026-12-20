import { seenMemory } from '../../lib/seenMemory'

export { pickFresh, seenTexts } from '../../lib/seenMemory'

/** Ingatan kartu pakar yang sudah pernah keluar di browser ini. */
export const cardMemory = seenMemory('voya:hotseat:seen')
