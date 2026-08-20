
import { useState, useCallback } from 'react';

interface DialogState {
  isOpen: boolean;
  data?: any;
}

export const useDialog = (initialState: boolean = false) => {
  const [state, setState] = useState<DialogState>({
    isOpen: initialState,
    data: null
  });

  const openDialog = useCallback((data?: any) => {
    setState({ isOpen: true, data });
  }, []);

  const closeDialog = useCallback(() => {
    setState({ isOpen: false, data: null });
  }, []);

  const toggleDialog = useCallback(() => {
    setState(prev => ({ ...prev, isOpen: !prev.isOpen }));
  }, []);

  return {
    isOpen: state.isOpen,
    data: state.data,
    openDialog,
    closeDialog,
    toggleDialog
  };
};
