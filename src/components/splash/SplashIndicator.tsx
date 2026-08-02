import React, { FC } from 'react';
import { Text, View } from 'react-native';

import { splashStyles } from '../../styles/splashStyles';

interface SplashIndicatorProps {
  totalSlides: number;
  currentIndex: number;
  highlight: string;
}

const SplashIndicator: FC<SplashIndicatorProps> = ({
  totalSlides,
  currentIndex,
  highlight,
}) => {
  return (
    <View style={splashStyles.indicatorWrapper}>
      <View style={splashStyles.indicatorContainer}>
        {Array.from({ length: totalSlides }).map((_, index) => (
          <View
            key={index}
            style={[
              splashStyles.dot,
              currentIndex === index && splashStyles.activeDot,
            ]}
          />
        ))}
      </View>

      <View>
        <Text style={splashStyles.highlight}>{highlight}</Text>
      </View>
    </View>
  );
};

export default SplashIndicator;
