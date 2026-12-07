'use client';

import { useCallback, useEffect, useRef } from 'react';

import { useDebouncedCallback } from '@/hooks/useDebounce';
import { useDocumentStore } from '@/stores/document-store';

interface QueuedSave<T> {
  value: T;
  sequence: number;
}

export function useAutoSave<T>(
  save: (value: T) => Promise<void>,
  delayMs = 800,
): (value: T) => void {
  const saveRef = useRef(save);
  const sequenceRef = useRef(0);
  const queueRef = useRef<Promise<void>>(Promise.resolve());

  useEffect(() => {
    saveRef.current = save;
  }, [save]);

  const runSave = useCallback(({ value, sequence }: QueuedSave<T>) => {
    const operation = queueRef.current.then(async () => {
      if (sequence !== sequenceRef.current) return;
      await saveRef.current(value);
      if (sequence === sequenceRef.current) {
        const now = new Date().toISOString();
        useDocumentStore.getState().setLastSavedAt(now);
        useDocumentStore.getState().setSaveStatus('saved');
      }
    });

    queueRef.current = operation.catch((error: unknown) => {
      if (sequence === sequenceRef.current) {
        useDocumentStore.getState().setSaveStatus('error');
      }
      // eslint-disable-next-line no-console
      console.error('Auto-save failed', error);
    });
  }, []);

  const debouncedSave = useDebouncedCallback(runSave, delayMs);

  return useCallback((value: T) => {
    sequenceRef.current += 1;
    useDocumentStore.getState().setSaveStatus('saving');
    debouncedSave({ value, sequence: sequenceRef.current });
  }, [debouncedSave]);
}
