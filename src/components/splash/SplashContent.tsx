import React, { FC } from 'react';
import { View, Text } from 'react-native';

import { splashStyles } from '../../styles/splashStyles';

interface SplashContentProps {
  title: string;
  subtitle: string;
}

const SplashContent: FC<SplashContentProps> = ({ title, subtitle }) => {
  return (
    <View style={splashStyles.contentContainer}>
      <Text style={splashStyles.title}>{title}</Text>

      <Text style={splashStyles.subtitle}>{subtitle}</Text>
    </View>
  );
};

export default SplashContent;
