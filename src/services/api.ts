import type { RootState } from '../store';

const wait = (ms: number) =>
  new Promise<void>(resolve => {
    setTimeout(() => resolve(), ms);
  });

export const apiService = {
  // Placeholder for future server synchronization.
  async syncBoardSnapshot(_state: RootState): Promise<void> {
    await wait(200);
  },
};
