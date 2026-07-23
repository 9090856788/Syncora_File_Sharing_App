import { View } from 'react-native';
import React, { FC } from 'react';
// import { homeHeaderStyles } from '../../styles/homeHeaderStyles';
import HomeHeader from '../../components/home/HomeHeader';
import { SafeAreaView } from 'react-native-safe-area-context';
import { commonStyles } from '../../styles/commonStyles';

const HomeScreen: FC = () => {
  return (
    <View style={commonStyles.baseContainer}>
      <SafeAreaView />
      {/* heading section */}
      <HomeHeader />

      {/* body section */}

      {/* footer section */}
    </View>
  );
};

export default HomeScreen;
