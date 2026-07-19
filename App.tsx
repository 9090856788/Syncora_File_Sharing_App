import React, { FC, useEffect } from 'react';
import Navigation from './src/navigation/Navigation';
import { requestPhotoPermission } from './src/utils/Constants';
import { checkFilePermissions } from './src/utils/libraryHelpers';
import { Platform } from 'react-native';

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

  return <Navigation />;
};

export default App;
