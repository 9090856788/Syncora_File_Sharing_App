import { Text, View } from 'react-native';
import React from 'react';
import { homeHeaderStyles } from '../../styles/homeHeaderStyles';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeHeader = () => {
  return (
    <View style={homeHeaderStyles.mainContainer}>
      <SafeAreaView />
      <View style={homeHeaderStyles.container}>
        <Text>Hello </Text>
      </View>
    </View>
  );
};

export default HomeHeader;
