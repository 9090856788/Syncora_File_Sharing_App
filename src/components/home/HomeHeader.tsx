import { Image, TouchableOpacity, View } from 'react-native';
import React, { FC, useState } from 'react';
import { homeHeaderStyles } from '../../styles/homeHeaderStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { commonStyles } from '../../styles/commonStyles';
import Icons from '../global/Icons';
import Svg, { Path, Defs, Stop, LinearGradient } from 'react-native-svg';
import { screenHeight, screenWidth, svgPath } from '../../utils/Constants';
import QRGenerateModal from '../modals/QRGenerateModal';

// import MaterialIcons from '@react-native-vector-icons/material-icons';
// import Ionicons from '@react-native-vector-icons/ionicons';
// import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';
const HomeHeader: FC = () => {
  const [isVisible] = useState(false);

  return (
    <View style={homeHeaderStyles.mainContainer}>
      <SafeAreaView />
      {/* <View>
        <MaterialIcons name="menu" size={40} color="red" />
        <Ionicons name="home-outline" size={40} color="blue" />
        <MaterialCommunityIcons name="home-account" size={40} color="green" />
      </View> */}
      <View style={[homeHeaderStyles.container, commonStyles.flexRowBetween]}>
        <TouchableOpacity>
          <Icons iconFamily="Ionicons" name="menu" size={24} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity>
          <Image
            source={require('../../assets/images/logo.png')}
            style={homeHeaderStyles.logo}
          />
        </TouchableOpacity>

        <TouchableOpacity>
          <Image
            source={require('../../assets/images/profile.jpg')}
            style={homeHeaderStyles.profile}
          />
        </TouchableOpacity>
      </View>
      <Svg
        height={screenHeight * 0.18}
        width={screenWidth}
        viewBox="0 0 1440 220"
        style={homeHeaderStyles.curve}
      >
        <Defs>
          <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#007AFF" stopOpacity="1" />
            <Stop offset="1" stopColor="#007AFF" stopOpacity="0.5" />
          </LinearGradient>
        </Defs>
        <Path fill="#80BFFF" d={svgPath} />
        <Path fill="url(#grad)" d={svgPath} />
      </Svg>
      {/* {modal visible when user click on profile icon, and modal will have options like view profile, edit profile, logout, etc.} */}
      {isVisible && <QRGenerateModal />}
    </View>
  );
};

export default HomeHeader;
