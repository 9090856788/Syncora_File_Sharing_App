import React, { FC } from 'react';
import { Image, View } from 'react-native';

import { splashStyles } from '../../styles/splashStyles';

const SplashLogo: FC = () => {
  return (
    <View style={splashStyles.logoContainer}>
      <Image
        source={require('../../assets/images/syncora_logo.png')}
        style={splashStyles.logo}
      />
    </View>
  );
};

export default SplashLogo;
