import React, { FC } from 'react';
// import { homeHeaderStyles } from '../../styles/homeHeaderStyles';
import HomeHeader from '../../components/home/HomeHeader';
import { SafeAreaView } from 'react-native-safe-area-context';
import { commonStyles } from '../../styles/commonStyles';

const HomeScreen: FC = () => {
  return (
    <SafeAreaView style={commonStyles.baseContainer}>
      {/* heading section */}
      <HomeHeader />

      {/* body section */}

      {/* footer section */}
    </SafeAreaView>
  );
};

export default HomeScreen;
