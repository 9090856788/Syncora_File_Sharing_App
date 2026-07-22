import { View, TouchableOpacity, Image } from 'react-native';
import React, { FC, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { homeHeaderStyles } from '../../styles/homeHeaderStyles';
import { commonStyles } from '../../styles/commonStyles';
import Icons from '../global/Icons';
// import Svg, { Path, Defs, Stop, LinearGradient } from 'react-native-svg';
// import { screenHeight, screenWidth, svgPath } from '../../utils/Constants';
import QRGenerateModal from '../modals/QRGenerateModal';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';

type HomeDrawerParamList = {
  HomeScreen: undefined;
  SendScreen: undefined;
  ReceiveScreen: undefined;
  ConnectionScreen: undefined;
};

const HomeHeader: FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const navigation =
    useNavigation<DrawerNavigationProp<HomeDrawerParamList, 'HomeScreen'>>();

  return (
    <View style={homeHeaderStyles.mainContainer}>
      <SafeAreaView />
      <View style={[homeHeaderStyles.container, commonStyles.flexRowBetween]}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Icons iconFamily="MaterialIcons" name="menu" color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity>
          <Image
            source={require('../../assets/images/logo.png')}
            style={homeHeaderStyles.logo}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setIsVisible(true)}>
          <Image
            source={require('../../assets/images/profile.jpg')}
            style={homeHeaderStyles.profile}
          />
        </TouchableOpacity>
        {/* <Svg
          height={screenHeight * 0.17}
          width={screenWidth}
          viewBox="0 0 1440 220"
          style={homeHeaderStyles.curve}
        >
          <Defs>
            <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#479af4" stopOpacity="1" />
              <Stop offset="1" stopColor="#479af4" stopOpacity="0.5" />
            </LinearGradient>
          </Defs>
          <Path fill="#80BFFF" d={svgPath} />
          <Path fill="url(#grad)" d={svgPath} />
        </Svg> */}

        {isVisible && (
          <QRGenerateModal
            visible={isVisible}
            onClose={() => setIsVisible(false)}
          />
        )}
      </View>
    </View>
  );
};

export default HomeHeader;
