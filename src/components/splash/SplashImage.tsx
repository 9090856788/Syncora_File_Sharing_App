import React, { FC } from 'react';
import { Image, ImageSourcePropType, View } from 'react-native';

import { splashStyles } from '../../styles/splashStyles';

interface SplashImageProps {
  image: ImageSourcePropType;
}

const SplashImage: FC<SplashImageProps> = ({ image }) => {
  return (
    <View style={splashStyles.imageContainer}>
      <Image source={image} style={splashStyles.image} />
    </View>
  );
};

export default SplashImage;
