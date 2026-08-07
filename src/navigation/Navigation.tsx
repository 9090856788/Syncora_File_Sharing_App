import React, { FC } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/Splash/SplashScreen';
import { navigationRef } from '../utils/NavigationUtil';
import DrawerNavigator from './DrawerNavigator';

const RootStack = createNativeStackNavigator();

const Navigation: FC = () => (
  <NavigationContainer ref={navigationRef}>
    <RootStack.Navigator
      initialRouteName="SplashScreen"
      screenOptions={{ headerShown: false }}
    >
      <RootStack.Screen name="SplashScreen" component={SplashScreen} />
      <RootStack.Screen name="MainDrawer" component={DrawerNavigator} />
    </RootStack.Navigator>
  </NavigationContainer>
);

export default Navigation;
