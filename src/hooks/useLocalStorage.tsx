
import { useState, useEffect, useCallback } from 'react';
import { errorHandler } from '@/utils/errorHandler';

interface UseLocalStorageOptions<T> {
  serializer?: {
    serialize: (value: T) => string;
    deserialize: (value: string) => T;
  };
  syncAcrossTabs?: boolean;
}

const defaultSerializer = {
  serialize: JSON.stringify,
  deserialize: JSON.parse
};

export const useLocalStorage = <T,>(
  key: string,
  initialValue: T,
  options: UseLocalStorageOptions<T> = {}
) => {
  const {
    serializer = defaultSerializer,
    syncAcrossTabs = true
  } = options;

  // Get initial value from localStorage or use provided initial value
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      if (typeof window === 'undefined') {
        return initialValue;
      }

      const item = window.localStorage.getItem(key);
      return item ? serializer.deserialize(item) : initialValue;
    } catch (error) {
      errorHandler.handleError(error as Error, 'low', { context: 'useLocalStorage.initialize' });
      return initialValue;
    }
  });

  // Update localStorage when value changes
  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);

      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, serializer.serialize(valueToStore));
      }
    } catch (error) {
      errorHandler.handleError(error as Error, 'low', { context: 'useLocalStorage.setValue' });
    }
  }, [key, storedValue, serializer]);

  // Remove item from localStorage
  const removeValue = useCallback(() => {
    try {
      setStoredValue(initialValue);
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(key);
      }
    } catch (error) {
      errorHandler.handleError(error as Error, 'low', { context: 'useLocalStorage.removeValue' });
    }
  }, [key, initialValue]);

  // Listen for changes in other tabs
  useEffect(() => {
    if (!syncAcrossTabs || typeof window === 'undefined') {
      return;
    }

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue !== null) {
        try {
          setStoredValue(serializer.deserialize(e.newValue));
        } catch (error) {
          errorHandler.handleError(error as Error, 'low', { context: 'useLocalStorage.storageChange' });
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key, serializer, syncAcrossTabs]);

  return {
    value: storedValue,
    setValue,
    removeValue,
    hasValue: typeof window !== 'undefined' && window.localStorage.getItem(key) !== null
  };
};
