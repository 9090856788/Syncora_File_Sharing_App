import React, { FC } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Animated from 'react-native-reanimated';

import SplashLogo from '../../components/splash/SplashLogo';
import SplashContent from '../../components/splash/SplashContent';
import SplashImage from '../../components/splash/SplashImage';
import SplashIndicator from '../../components/splash/SplashIndicator';

import useSplash from '../../hooks/useSplash';
import { splashSlides } from '../../constants/splashData';
import { Gradients } from '../../constants/gradients';
import { splashStyles } from '../../styles/splashStyles';

const SplashScreen: FC = () => {
  const { currentIndex, currentSlide, animatedStyle } = useSplash();

  return (
    <LinearGradient
      colors={Gradients.splash}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={splashStyles.container}
    >
      <SafeAreaView style={splashStyles.safeArea} edges={['top']}>
        {/* =========================
             Header
        ========================= */}

        <View style={splashStyles.headerContainer}>
          <SplashLogo />

          <SplashContent title="Syncora" subtitle="Share Anything, Anywhere" />
        </View>

        {/* =========================
             Splash Image
        ========================= */}

        <View style={splashStyles.imageContainer}>
          <Animated.View
            style={[splashStyles.animatedContainer, animatedStyle]}
          >
            <SplashImage image={currentSlide.image} />
          </Animated.View>
        </View>

        {/* =========================
             Footer
        ========================= */}

        <View style={splashStyles.footerContainer}>
          <Animated.View
            style={[splashStyles.animatedContainer, animatedStyle]}
          >
            <SplashIndicator
              currentIndex={currentIndex}
              totalSlides={splashSlides.length}
              highlight={currentSlide.highlight}
            />
          </Animated.View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default SplashScreen;
