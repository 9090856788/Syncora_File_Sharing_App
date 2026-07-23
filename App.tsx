import React, { FC, useEffect } from 'react';
import { Platform, StatusBar, useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import Navigation from './src/navigation/Navigation';
import { requestPhotoPermission } from './src/utils/Constants';
import { checkFilePermissions } from './src/utils/libraryHelpers';
import { commonStyles } from './src/styles/commonStyles';

type NavigationProps = {
  safeAreaInsets: ReturnType<typeof useSafeAreaInsets>;
};

const NavigationComponent = Navigation as React.ComponentType<NavigationProps>;

const App: FC = () => {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <GestureHandlerRootView style={commonStyles.baseContainer}>
      <SafeAreaProvider>
        <StatusBar
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
          translucent
          backgroundColor="transparent"
        />
        <AppContent />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

const AppContent: FC = () => {
  const safeAreaInsets = useSafeAreaInsets();

  useEffect(() => {
    const initializeApp = async () => {
      if (Platform.OS === 'ios') {
        await requestPhotoPermission();
      }

      await checkFilePermissions();
    };

    initializeApp();
  }, []);

  return <NavigationComponent safeAreaInsets={safeAreaInsets} />;
};

export default App;
