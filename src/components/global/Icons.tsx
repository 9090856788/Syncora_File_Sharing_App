import { View } from 'react-native';
import React from 'react';
import { RFValue } from 'react-native-responsive-fontsize';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/FontAwesome';

interface IconProps {
  name: string;
  size: number;
  color: string;
  iconFamily:
    | 'MaterialCommunityIcons'
    | 'FontAwesome'
    | 'Ionicons'
    | 'Feather'
    | 'AntDesign'
    | 'Foundation'
    | 'MaterialIcons'
    | 'Octicons'
    | 'SimpleLineIcons';
}
const Icons: React.FC<IconProps> = ({ name, size, color, iconFamily }) => {
  return (
    <View>
      {iconFamily === 'Ionicons' && (
        <Ionicons name={name} size={RFValue(size)} color={color} />
      )}

      {iconFamily === 'MaterialCommunityIcons' && (
        <MaterialCommunityIcons
          name={name}
          size={RFValue(size)}
          color={color}
        />
      )}

      {iconFamily === 'MaterialIcons' && (
        <MaterialIcons name={name} size={RFValue(size)} color={color} />
      )}
    </View>
  );
};

export default Icons;
