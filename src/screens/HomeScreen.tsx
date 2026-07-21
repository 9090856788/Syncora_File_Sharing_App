import { View } from 'react-native';
import React, { FC } from 'react';
import { homeHeaderStyles } from '../styles/homeHeaderStyles';
import HomeHeader from '../components/home/HomeHeader';

const HomeScreen: FC = () => {
  return (
    <View style={homeHeaderStyles.mainContainer}>
      {/* heading section */}
      <HomeHeader />

      {/* body section */}

      {/* footer section */}
    </View>
  );
};

export default HomeScreen;
