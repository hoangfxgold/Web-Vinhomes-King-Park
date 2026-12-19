import { useEffect, useState } from 'react';
import { extractIdbVideoId, loadVideoRecord } from '../utils/videoStorage';

export interface ResolvedVideoState {
  playableUrl: string;
  loading: boolean;
  isExpiredBlob: boolean;
  missingStoredVideo: boolean;
  fileMeta: { name: string; size: number; type: string } | null;
}

/**
 * Resolves `idb:video:...` URLs into live object URLs from IndexedDB
 * and detects expired legacy `blob:` URLs persisted across reloads.
 */
export function useResolvedVideoUrl(rawUrl: string): ResolvedVideoState {
  const [state, setState] = useState<ResolvedVideoState>({
    playableUrl: '',
    loading: false,
    isExpiredBlob: false,
    missingStoredVideo: false,
    fileMeta: null,
  });

  useEffect(() => {
    const trimmed = (rawUrl || '').trim();
    if (!trimmed) {
      setState({
        playableUrl: '',
        loading: false,
        isExpiredBlob: false,
        missingStoredVideo: false,
        fileMeta: null,
      });
      return;
    }

    const idbId = extractIdbVideoId(trimmed);
    let cancelled = false;
    let createdObjectUrl: string | null = null;

    if (idbId) {
      setState((prev) => ({
        ...prev,
        loading: true,
        isExpiredBlob: false,
        missingStoredVideo: false,
      }));

      loadVideoRecord(idbId)
        .then((record) => {
          if (cancelled) return;
          if (!record) {
            setState({
              playableUrl: '',
              loading: false,
              isExpiredBlob: false,
              missingStoredVideo: true,
              fileMeta: null,
            });
            return;
          }
          createdObjectUrl = URL.createObjectURL(record.blob);
          setState({
            playableUrl: createdObjectUrl,
            loading: false,
            isExpiredBlob: false,
            missingStoredVideo: false,
            fileMeta: { name: record.name, size: record.size, type: record.type },
          });
        })
        .catch(() => {
          if (cancelled) return;
          setState({
            playableUrl: '',
            loading: false,
            isExpiredBlob: false,
            missingStoredVideo: true,
            fileMeta: null,
          });
        });

      return () => {
        cancelled = true;
        if (createdObjectUrl) URL.revokeObjectURL(createdObjectUrl);
      };
    }

    // Legacy `blob:` URL check — blob URLs saved before a reload become dead
    if (trimmed.startsWith('blob:')) {
      setState({
        playableUrl: trimmed,
        loading: true,
        isExpiredBlob: false,
        missingStoredVideo: false,
        fileMeta: null,
      });
      fetch(trimmed, { method: 'HEAD' })
        .then((res) => {
          if (cancelled) return;
          setState({
            playableUrl: res.ok ? trimmed : '',
            loading: false,
            isExpiredBlob: !res.ok,
            missingStoredVideo: false,
            fileMeta: null,
          });
        })
        .catch(() => {
          if (cancelled) return;
          setState({
            playableUrl: '',
            loading: false,
            isExpiredBlob: true,
            missingStoredVideo: false,
            fileMeta: null,
          });
        });

      return () => {
        cancelled = true;
      };
    }

    setState({
      playableUrl: trimmed,
      loading: false,
      isExpiredBlob: false,
      missingStoredVideo: false,
      fileMeta: null,
    });

    return () => {
      cancelled = true;
    };
  }, [rawUrl]);

  return state;
}
