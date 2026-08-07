import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import CurvedTabs from './CurvedTabs';
import SendScreen from '../screens/Send/SendScreen';
import ConnectionScreen from '../screens/Connection/ConnectionScreen';
import ReceiveScreen from '../screens/Receive/ReceiveScreen';

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Drawer.Screen name="Home" component={CurvedTabs} />
      <Drawer.Screen name="Send" component={SendScreen} />
      <Drawer.Screen name="Receive" component={ReceiveScreen} />
      <Drawer.Screen name="Connection" component={ConnectionScreen} />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;
