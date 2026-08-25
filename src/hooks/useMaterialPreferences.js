import { useState, useEffect, useCallback } from 'react';

const LS_KEY = 'materialPreferences';

const DEFAULT_PREFS = { wood: [], glass: [], paint: [] };

function loadPrefs() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw);
    return {
      wood: Array.isArray(parsed.wood) ? parsed.wood : [],
      glass: Array.isArray(parsed.glass) ? parsed.glass : [],
      paint: Array.isArray(parsed.paint) ? parsed.paint : [],
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

function savePrefs(prefs) {
  localStorage.setItem(LS_KEY, JSON.stringify(prefs));
}

export function useMaterialPreferences() {
  const [preferences, setPreferences] = useState(loadPrefs);

  // Sync across tabs
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === LS_KEY) setPreferences(loadPrefs());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const isSelected = useCallback(
    (id) => {
      const all = [...preferences.wood, ...preferences.glass, ...preferences.paint];
      return all.includes(id);
    },
    [preferences]
  );

  const selectMaterial = useCallback((id, category) => {
    setPreferences((prev) => {
      const updated = { ...prev, [category]: [id] }; // one per category
      savePrefs(updated);
      return updated;
    });
  }, []);

  const removeMaterial = useCallback((id, category) => {
    setPreferences((prev) => {
      const updated = { ...prev, [category]: prev[category].filter((i) => i !== id) };
      savePrefs(updated);
      return updated;
    });
  }, []);

  const clearCategory = useCallback((category) => {
    setPreferences((prev) => {
      const updated = { ...prev, [category]: [] };
      savePrefs(updated);
      return updated;
    });
  }, []);

  const clearAll = useCallback(() => {
    savePrefs(DEFAULT_PREFS);
    setPreferences(DEFAULT_PREFS);
  }, []);

  return {
    preferences,
    isSelected,
    selectMaterial,
    removeMaterial,
    clearCategory,
    clearAll,
  };
}
