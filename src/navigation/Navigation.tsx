import React, { FC } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import SplashScreen from '../screens/SplashScreen';
import HomeScreen from '../screens/HomeScreen';
import SendScreen from '../screens/SendScreen';
import ReceiveScreen from '../screens/ReceiveScreen';
import ConnectionScreen from '../screens/ConnectionScreen';
import { navigationRef } from '../utils/NavigationUtil';

const RootStack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();
const HomeStack = createNativeStackNavigator();

const HomeStackScreen: FC = () => (
  <HomeStack.Navigator screenOptions={{ headerShown: false }}>
    <HomeStack.Screen name="HomeScreen" component={HomeScreen} />
  </HomeStack.Navigator>
);

const MainDrawer: FC = () => (
  <Drawer.Navigator
    initialRouteName="Home"
    screenOptions={{
      headerShown: false,
      drawerPosition: 'left',
      drawerType: 'slide',
      swipeEdgeWidth: 80,
    }}
  >
    <Drawer.Screen name="Home" component={HomeStackScreen} />
    <Drawer.Screen name="Send" component={SendScreen} />
    <Drawer.Screen name="Receive" component={ReceiveScreen} />
    <Drawer.Screen name="Connection" component={ConnectionScreen} />
  </Drawer.Navigator>
);

const Navigation: FC = () => (
  <NavigationContainer ref={navigationRef}>
    <RootStack.Navigator
      initialRouteName="SplashScreen"
      screenOptions={{ headerShown: false }}
    >
      <RootStack.Screen name="SplashScreen" component={SplashScreen} />
      <RootStack.Screen name="MainDrawer" component={MainDrawer} />
    </RootStack.Navigator>
  </NavigationContainer>
);

export default Navigation;
