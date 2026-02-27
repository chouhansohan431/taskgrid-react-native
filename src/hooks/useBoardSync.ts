import { useEffect } from 'react';

import { apiService } from '../services/api';
import { useAppSelector } from './useAppStore';

export const useBoardSync = () => {
  const rootState = useAppSelector(state => state);

  useEffect(() => {
    const timeout = setTimeout(() => {
      apiService.syncBoardSnapshot(rootState).catch(() => null);
    }, 600);

    return () => clearTimeout(timeout);
  }, [rootState]);
};
