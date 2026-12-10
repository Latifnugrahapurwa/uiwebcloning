import { get, set } from 'idb-keyval';
import type { AppState } from './types';
const KEY = 'uicrg-state-v1';
export async function loadState():Promise<AppState|null>{ try { return await get<AppState>(KEY) ?? null; } catch { return null; } }
export async function saveState(state:AppState):Promise<void>{ await set(KEY,state); }
