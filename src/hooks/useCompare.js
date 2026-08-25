import { useState, useCallback } from 'react';

const MAX_COMPARE = 4;

export function useCompare() {
  const [compareIds, setCompareIds] = useState([]);

  const isInCompare = useCallback((id) => compareIds.includes(id), [compareIds]);

  const toggleCompare = useCallback((id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((cid) => cid !== id);
      }
      if (prev.length >= MAX_COMPARE) return prev; // max 4
      return [...prev, id];
    });
  }, []);

  const removeFromCompare = useCallback((id) => {
    setCompareIds((prev) => prev.filter((cid) => cid !== id));
  }, []);

  const clearCompare = useCallback(() => {
    setCompareIds([]);
  }, []);

  const canAddMore = compareIds.length < MAX_COMPARE;

  return { compareIds, isInCompare, toggleCompare, removeFromCompare, clearCompare, canAddMore, maxCompare: MAX_COMPARE };
}
