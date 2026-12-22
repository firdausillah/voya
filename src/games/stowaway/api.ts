import { callServer, sessionStore, useRoom } from '../werewolf/api'
import type { PlayerSession } from '../werewolf/api'
import type { PublicView } from './types'

/** Memakai penghubung ruang yang sama dengan Werewolf, tapi ke server Penumpang Gelap. */
const PATH = '/api/stowaway'

export const call = <T,>(body: object) => callServer<T>(body, PATH)
export const useStowRoom = <V extends PublicView>(auth: object | null, intervalMs: number) =>
  useRoom<V>(auth, intervalMs, PATH)

export interface HostSession {
  code: string
  hostKey: string
}

export const hostSession = sessionStore<HostSession>('voya:stowaway:host')
export const playerSession = sessionStore<PlayerSession>('voya:stowaway:player')
