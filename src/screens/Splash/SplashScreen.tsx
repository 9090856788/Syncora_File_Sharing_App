import { View, Animated } from 'react-native';
import React, { FC, useEffect, useRef } from 'react';
import { navigate } from '../../utils/NavigationUtil';
import { commonStyles } from '../../styles/commonStyles';

const SplashScreen: FC = () => {
  const scaleAnim = useRef(new Animated.Value(0)).current;

  const navigateToHomeScreen = () => {
    navigate('MainDrawer');
  };

  useEffect(() => {
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: true,
    }).start();
    const timerId = setTimeout(navigateToHomeScreen, 1500);
    return () => clearTimeout(timerId);
  }, [scaleAnim]);

  return (
    <View style={commonStyles.baseContainer}>
      <View style={commonStyles.container}>
        <Animated.Image
          source={require('../../assets/images/syncora_logo.png')}
          style={[commonStyles.img, { transform: [{ scale: scaleAnim }] }]}
        />
      </View>
    </View>
  );
};

export default SplashScreen;
