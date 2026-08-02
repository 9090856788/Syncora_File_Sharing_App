import React, { FC, ReactNode, useMemo } from 'react';
import {
  Platform,
  StyleProp,
  StyleSheet,
  Text,
  TextProps,
  TextStyle,
} from 'react-native';
import { RFValue } from 'react-native-responsive-fontsize';

import { Colors } from '../../utils/Constants';

export type Variant = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'h7';

export type FontFamily =
  | 'Okra-Light'
  | 'Okra-Regular'
  | 'Okra-Medium'
  | 'Okra-Bold'
  | 'Okra-Black';

type PlatformType = 'android' | 'ios';

interface TypographyConfig {
  android: number;
  ios: number;
  fontFamily: FontFamily;
}

const typography: Record<Variant, TypographyConfig> = {
  h1: {
    android: 24,
    ios: 22,
    fontFamily: 'Okra-Bold',
  },
  h2: {
    android: 22,
    ios: 20,
    fontFamily: 'Okra-Bold',
  },
  h3: {
    android: 20,
    ios: 18,
    fontFamily: 'Okra-Medium',
  },
  h4: {
    android: 18,
    ios: 16,
    fontFamily: 'Okra-Medium',
  },
  h5: {
    android: 16,
    ios: 14,
    fontFamily: 'Okra-Regular',
  },
  h6: {
    android: 12,
    ios: 10,
    fontFamily: 'Okra-Regular',
  },
  h7: {
    android: 10,
    ios: 9,
    fontFamily: 'Okra-Regular',
  },
};

export interface CustomTextProps extends TextProps {
  variant?: Variant;
  fontFamily?: FontFamily;
  fontSize?: number;
  fontWeight?: TextStyle['fontWeight'];
  color?: string;
  style?: StyleProp<TextStyle>;
  children?: ReactNode;
}

const CustomText: FC<CustomTextProps> = ({
  variant = 'h5',
  fontFamily,
  fontSize,
  fontWeight,
  color = Colors.text,
  style,
  children,
  ...rest
}) => {
  const platform = Platform.OS as PlatformType;

  const textStyle = useMemo<TextStyle>(() => {
    const config = typography[variant];

    return {
      fontSize: RFValue(fontSize ?? config[platform]),
      fontFamily: fontFamily ?? config.fontFamily,
      fontWeight,
      color,
    };
  }, [variant, fontFamily, fontSize, fontWeight, color, platform]);

  return (
    <Text {...rest} style={[styles.text, textStyle, style]}>
      {children}
    </Text>
  );
};

export default React.memo(CustomText);

const styles = StyleSheet.create({
  text: {
    textAlign: 'left',
    includeFontPadding: false,
  },
});
