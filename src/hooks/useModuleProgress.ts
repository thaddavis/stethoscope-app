import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'module_completions_v1';

export function useModuleProgress() {
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (stored) {
          const parsed: string[] = JSON.parse(stored);
          setCompletedIds(new Set(parsed));
        }
      })
      .catch(() => {
        // ignore storage errors, start fresh
      })
      .finally(() => setLoading(false));
  }, []);

  const markComplete = useCallback(async (moduleId: string) => {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      next.add(moduleId);
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(next))).catch(
        () => {},
      );
      return next;
    });
  }, []);

  const markIncomplete = useCallback(async (moduleId: string) => {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      next.delete(moduleId);
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(next))).catch(
        () => {},
      );
      return next;
    });
  }, []);

  const isComplete = useCallback(
    (moduleId: string) => completedIds.has(moduleId),
    [completedIds],
  );

  const resetAll = useCallback(async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setCompletedIds(new Set());
  }, []);

  return { completedIds, loading, isComplete, markComplete, markIncomplete, resetAll };
}
