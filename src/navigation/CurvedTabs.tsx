import React, { FC } from 'react';
import { TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { CurvedBottomBar } from 'react-native-curved-bottom-bar';

import Icons from '../components/global/Icons';
import HomeScreen from '../screens/Home/HomeScreen';
import ScannerScreen from '../screens/Scanner/ScannerScreen';
import FilesScreen from '../screens/Files/FilesScreen';

const CurvedTabs: FC = () => {
  const renderTabBar = ({ routeName, selectedTab, navigate }: any) => {
    const color = routeName === selectedTab ? '#479AF4' : '#888';

    return (
      <TouchableOpacity
        style={styles.tabBarItem}
        onPress={() => navigate(routeName)}
      >
        <Icons
          iconFamily="Ionicons"
          name={routeName === 'Home' ? 'home' : 'folder'}
          size={24}
          color={color}
        />
      </TouchableOpacity>
    );
  };

  return (
    <CurvedBottomBar.Navigator
      id="curved-tabs"
      width={Dimensions.get('window').width}
      type="DOWN"
      height={65}
      circleWidth={65}
      bgColor="#FFFFFF"
      style={{}}
      shadowStyle={{}}
      screenListeners={{}}
      defaultScreenOptions={{}}
      initialRouteName="Home"
      borderTopLeftRight
      borderColor="transparent"
      borderWidth={0}
      circlePosition="CENTER"
      backBehavior="initialRoute"
      renderCircle={({ navigate }: any) => (
        <TouchableOpacity
          style={styles.centerButton}
          onPress={() => navigate('Scanner')}
        >
          <Icons iconFamily="Ionicons" name="scan" size={28} color="#FFFFFF" />
        </TouchableOpacity>
      )}
      tabBar={renderTabBar}
      screenOptions={{ headerShown: false }}
    >
      <CurvedBottomBar.Screen
        name="Home"
        position="LEFT"
        component={HomeScreen}
      />

      <CurvedBottomBar.Screen
        name="Scanner"
        component={ScannerScreen}
        position="CENTER"
      />

      <CurvedBottomBar.Screen
        name="Files"
        position="RIGHT"
        component={FilesScreen}
      />
    </CurvedBottomBar.Navigator>
  );
};

export default CurvedTabs;

const styles = StyleSheet.create({
  tabBarItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  centerButton: {
    width: 65,
    height: 65,
    borderRadius: 33,
    backgroundColor: '#479AF4',
    justifyContent: 'center',
    alignItems: 'center',
    bottom: 20,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
});
