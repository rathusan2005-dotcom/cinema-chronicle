import { FilmRecord, ProfileId, UserPersonalNote } from '../types';

const DB_NAME = 'cinema_chronicle_db';
const DB_VERSION = 1;
const STORE_DATA = 'cinema_dataset';
const STORE_NOTES = 'user_notes';
const ACTIVE_PROFILE_KEY = 'cinema_chronicle_active_profile';
const US_UNLOCKED_KEY = 'cinema_chronicle_us_unlocked';

export function loadUsUnlocked(): boolean {
  try {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(US_UNLOCKED_KEY) === 'true';
    }
  } catch {}
  return false;
}

export function saveUsUnlocked(unlocked: boolean): void {
  try {
    localStorage.setItem(US_UNLOCKED_KEY, unlocked ? 'true' : 'false');
  } catch {}
}

interface StoredDataset {
  id: string;
  filename: string;
  importedAt: string;
  records: Array<Omit<FilmRecord, 'timestamp'> & { timestamp: string }>;
}

function getArchiveKey(profileId: ProfileId): string {
  return profileId === 'rath' ? 'current_archive' : `current_archive_${profileId}`;
}

export function loadActiveProfileId(): ProfileId {
  try {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = (params.get('profile') || params.get('u') || '').toLowerCase();
      if (fromUrl === 'naadia' || fromUrl === 'nads' || fromUrl === 'naadia_777') {
        localStorage.setItem(ACTIVE_PROFILE_KEY, 'naadia');
        return 'naadia';
      }
      if (fromUrl === 'rath' || fromUrl === 'rathhh') {
        localStorage.setItem(ACTIVE_PROFILE_KEY, 'rath');
        return 'rath';
      }
      const saved = localStorage.getItem(ACTIVE_PROFILE_KEY);
      if (saved === 'naadia' || saved === 'rath') return saved;
    }
  } catch {}
  return 'rath';
}

export function saveActiveProfileId(profileId: ProfileId): void {
  try {
    localStorage.setItem(ACTIVE_PROFILE_KEY, profileId);
  } catch {}
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      return reject(new Error('IndexedDB not supported in this environment'));
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_DATA)) {
        db.createObjectStore(STORE_DATA, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_NOTES)) {
        db.createObjectStore(STORE_NOTES, { keyPath: 'key' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Saves parsed Letterboxd film records to local IndexedDB.
 */
export async function saveArchiveToDB(
  records: FilmRecord[],
  filename: string,
  profileId: ProfileId = 'rath'
): Promise<void> {
  try {
    const db = await openDB();
    const serializedRecords = records.map(r => ({
      ...r,
      timestamp: r.timestamp.toISOString()
    }));

    const payload: StoredDataset = {
      id: getArchiveKey(profileId),
      filename,
      importedAt: new Date().toISOString(),
      records: serializedRecords
    };

    return new Promise((resolve, reject) => {
      const tx = db.transaction([STORE_DATA], 'readwrite');
      const store = tx.objectStore(STORE_DATA);
      const putReq = store.put(payload);

      putReq.onsuccess = () => resolve();
      putReq.onerror = () => reject(putReq.error);
    });
  } catch (err) {
    console.error('Failed to save archive to IndexedDB:', err);
  }
}

/**
 * Loads persisted Letterboxd film records from IndexedDB.
 */
export async function loadArchiveFromDB(profileId: ProfileId = 'rath'): Promise<{
  records: FilmRecord[];
  filename: string;
  importedAt: string;
} | null> {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction([STORE_DATA], 'readonly');
      const store = tx.objectStore(STORE_DATA);
      const getReq = store.get(getArchiveKey(profileId));

      getReq.onsuccess = () => {
        const result: StoredDataset | undefined = getReq.result;
        if (!result || !result.records || result.records.length === 0) {
          resolve(null);
          return;
        }

        const deserialized: FilmRecord[] = result.records.map(r => ({
          ...r,
          timestamp: new Date(r.timestamp)
        }));

        resolve({
          records: deserialized,
          filename: result.filename,
          importedAt: result.importedAt
        });
      };

      getReq.onerror = () => resolve(null);
    });
  } catch (err) {
    console.error('Failed to load archive from IndexedDB:', err);
    return null;
  }
}

/**
 * Purges the custom dataset from IndexedDB (resets to Rath's preloaded Letterboxd archive).
 */
export async function clearArchiveFromDB(profileId: ProfileId = 'rath'): Promise<void> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction([STORE_DATA], 'readwrite');
      const store = tx.objectStore(STORE_DATA);
      const delReq = store.delete(getArchiveKey(profileId));

      delReq.onsuccess = () => resolve();
      delReq.onerror = () => reject(delReq.error);
    });
  } catch (err) {
    console.error('Failed to clear archive from IndexedDB:', err);
  }
}

/**
 * Saves personal notes & celluloid annotations to IndexedDB.
 */
export async function saveNotesToDB(notes: Record<string, UserPersonalNote>): Promise<void> {
  try {
    const db = await openDB();
    const tx = db.transaction([STORE_NOTES], 'readwrite');
    const store = tx.objectStore(STORE_NOTES);

    store.clear();
    Object.entries(notes).forEach(([key, note]) => {
      store.put({ key, ...note });
    });
  } catch (err) {
    console.error('Failed to save notes to IndexedDB:', err);
  }
}

/**
 * Loads personal notes & celluloid annotations from IndexedDB.
 */
export async function loadNotesFromDB(): Promise<Record<string, UserPersonalNote> | null> {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction([STORE_NOTES], 'readonly');
      const store = tx.objectStore(STORE_NOTES);
      const getAllReq = store.getAll();

      getAllReq.onsuccess = () => {
        const rows = getAllReq.result;
        if (!rows || rows.length === 0) {
          resolve(null);
          return;
        }
        const map: Record<string, UserPersonalNote> = {};
        rows.forEach((row: any) => {
          const { key, ...note } = row;
          map[key] = note as UserPersonalNote;
        });
        resolve(map);
      };

      getAllReq.onerror = () => resolve(null);
    });
  } catch (err) {
    console.error('Failed to load notes from IndexedDB:', err);
    return null;
  }
}
