import React, { useEffect, useState } from 'react';
import { StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider } from 'react-redux';

import ErrorBoundary from './src/components/ErrorBoundary';
import LoadingState from './src/components/LoadingState';
import { useBoardSync } from './src/hooks/useBoardSync';
import { useAppTheme } from './src/hooks/useAppTheme';
import { AppNavigator } from './src/navigation/AppNavigator';
import { storageService } from './src/services/storage';
import { store } from './src/store';
import { hydrateBoardState } from './src/store/slices/boardSlice';
import { hydrateSettingsState } from './src/store/slices/settingsSlice';

const rootStyle = { flex: 1 } as const;

const AppContent = () => {
  const { isDark } = useAppTheme();
  useBoardSync();

  return (
    <>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <ErrorBoundary>
        <AppNavigator />
      </ErrorBoundary>
    </>
  );
};

const BootstrapApp = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const [board, settings] = await Promise.all([
          storageService.loadBoard(),
          storageService.loadSettings(),
        ]);

        if (board) {
          store.dispatch(hydrateBoardState(board));
        }

        if (settings) {
          store.dispatch(hydrateSettingsState(settings));
        }
      } finally {
        setLoading(false);
      }
    };

    bootstrap().catch(() => null);
  }, []);

  if (loading) {
    return <LoadingState />;
  }

  return <AppContent />;
};

function App() {
  return (
    <GestureHandlerRootView style={rootStyle}>
      <Provider store={store}>
        <BootstrapApp />
      </Provider>
    </GestureHandlerRootView>
  );
}

export default App;
