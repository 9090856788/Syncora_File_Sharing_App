import React from 'react';
import { RFValue } from 'react-native-responsive-fontsize';

import Ionicons from '@react-native-vector-icons/ionicons';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';

interface BaseIconProps {
  size?: number;
  color?: string;
}

type IconProps =
  | (BaseIconProps & {
      iconFamily: 'Ionicons';
      name: React.ComponentProps<typeof Ionicons>['name'];
    })
  | (BaseIconProps & {
      iconFamily: 'MaterialIcons';
      name: React.ComponentProps<typeof MaterialIcons>['name'];
    })
  | (BaseIconProps & {
      iconFamily: 'MaterialCommunityIcons';
      name: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
    });

const Icons: React.FC<IconProps> = ({
  iconFamily,
  name,
  size = 24,
  color = '#000',
}) => {
  switch (iconFamily) {
    case 'Ionicons':
      return <Ionicons name={name} size={RFValue(size)} color={color} />;

    case 'MaterialIcons':
      return <MaterialIcons name={name} size={RFValue(size)} color={color} />;

    case 'MaterialCommunityIcons':
      return (
        <MaterialCommunityIcons
          name={name}
          size={RFValue(size)}
          color={color}
        />
      );

    default:
      return null;
  }
};

export default Icons;
