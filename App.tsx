import React, { FC, useEffect } from 'react';
import { Platform } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Navigation from './src/navigation/Navigation';
import { requestPhotoPermission } from './src/utils/Constants';
import { checkFilePermissions } from './src/utils/libraryHelpers';
import { commonStyles } from './src/styles/commonStyles';

const App: FC = () => {
  useEffect(() => {
    const requestPermissions = async () => {
      if (Platform.OS === 'ios') {
        await requestPhotoPermission();
      }

      await checkFilePermissions();
    };

    requestPermissions();
  }, []);
  return (
    <GestureHandlerRootView style={commonStyles.baseContainer}>
      <Navigation />
    </GestureHandlerRootView>
  );
};

export default App;
