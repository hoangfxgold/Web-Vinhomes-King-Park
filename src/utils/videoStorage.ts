export const IDB_VIDEO_PREFIX = 'idb:video:';

const DB_NAME = 'kingpark_media_db';
const DB_VERSION = 1;
const STORE_NAME = 'videos';

export interface StoredVideoRecord {
  id: string;
  blob: Blob;
  name: string;
  type: string;
  size: number;
  updatedAt: number;
}

function openMediaDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('Trình duyệt không hỗ trợ lưu trữ video cục bộ (IndexedDB).'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Không thể mở bộ nhớ video cục bộ.'));
  });
}

export function makeIdbVideoUrl(id: string): string {
  return `${IDB_VIDEO_PREFIX}${id}`;
}

export function extractIdbVideoId(url: string): string | null {
  if (!url || !url.startsWith(IDB_VIDEO_PREFIX)) return null;
  const id = url.slice(IDB_VIDEO_PREFIX.length).trim();
  return id || null;
}

export async function saveVideoBlob(
  file: File,
  id = 'main'
): Promise<{ url: string; meta: Omit<StoredVideoRecord, 'blob'> }> {
  const db = await openMediaDb();
  const record: StoredVideoRecord = {
    id,
    blob: file,
    name: file.name || 'video.mp4',
    type: file.type || 'video/mp4',
    size: file.size,
    updatedAt: Date.now(),
  };

  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error || new Error('Không thể lưu tệp video vào trình duyệt.'));
    tx.onabort = () => reject(tx.error || new Error('Lưu tệp video bị gián đoạn.'));
  });

  db.close();
  return {
    url: makeIdbVideoUrl(id),
    meta: {
      id: record.id,
      name: record.name,
      type: record.type,
      size: record.size,
      updatedAt: record.updatedAt,
    },
  };
}

export async function loadVideoRecord(id: string): Promise<StoredVideoRecord | null> {
  const db = await openMediaDb();
  const result = await new Promise<StoredVideoRecord | null>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).get(id);
    req.onsuccess = () => resolve((req.result as StoredVideoRecord) || null);
    req.onerror = () => reject(req.error || new Error('Không thể đọc video từ bộ nhớ.'));
  });
  db.close();
  return result;
}

export async function deleteVideoRecord(id: string): Promise<void> {
  try {
    const db = await openMediaDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // ignore cleanup errors
  }
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 MB';
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(0)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
