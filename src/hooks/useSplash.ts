/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { splashSlides } from '../constants/splashData';

const SLIDE_DURATION = 3000;
const FADE_DURATION = 400;

const useSplash = () => {
  const navigation = useNavigation<any>();

  const [currentIndex, setCurrentIndex] = useState(0);

  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const goToNextSlide = () => {
    setCurrentIndex(prev => prev + 1);

    opacity.value = withTiming(1, {
      duration: FADE_DURATION,
    });
  };

  const navigateHome = () => {
    navigation.replace('MainDrawer');
  };

  useEffect(() => {
    if (currentIndex === splashSlides.length - 1) {
      const timeout = setTimeout(() => {
        navigateHome();
      }, SLIDE_DURATION);

      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      opacity.value = withTiming(
        0,
        {
          duration: FADE_DURATION,
        },
        finished => {
          if (finished) {
            runOnJS(goToNextSlide)();
          }
        },
      );
    }, SLIDE_DURATION);

    return () => clearTimeout(timeout);
  }, [currentIndex]);

  return {
    currentIndex,
    currentSlide: splashSlides[currentIndex],
    animatedStyle,
  };
};

export default useSplash;
