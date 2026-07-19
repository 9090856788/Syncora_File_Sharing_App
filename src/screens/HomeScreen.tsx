import { View } from 'react-native';
import React, { FC } from 'react';
import { homeHeaderStyles } from '../styles/homeHeaderStyles';
import HomeHeader from '../components/home/HomeHeader';

const HomeScreen: FC = () => {
  return (
    <View style={homeHeaderStyles.mainContainer}>
      <HomeHeader />
    </View>
  );
};

export default HomeScreen;
