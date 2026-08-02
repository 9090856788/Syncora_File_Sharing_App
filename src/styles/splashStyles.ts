import { StyleSheet } from 'react-native';
import { RFValue } from 'react-native-responsive-fontsize';

import { Colors, Radius, Spacing, Typography } from '../constants';

import { screenHeight, screenWidth } from '../utils/Constants';

export const splashStyles = StyleSheet.create({
  //==========================================
  // Root
  //==========================================

  container: {
    flex: 1,
  },

  safeArea: {
    flex: 1,
  },

  //==========================================
  // Header
  //==========================================

  headerContainer: {
    height: screenHeight * 0.28,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingBottom: RFValue(10),
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: RFValue(10),
  },

  logo: {
    width: RFValue(150),
    height: RFValue(70),
    resizeMode: 'contain',
  },

  contentContainer: {
    alignItems: 'center',
  },

  title: {
    fontSize: Typography.h1,
    color: Colors.white,
    fontWeight: '700',
  },

  subtitle: {
    marginTop: RFValue(8),
    fontSize: Typography.body,
    color: Colors.white,
    opacity: 0.9,
    textAlign: 'center',
  },

  //==========================================
  // Image
  //==========================================

  imageContainer: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  image: {
    width: screenWidth * 1.02,
    height: screenHeight * 0.4,
    resizeMode: 'contain',
  },

  //==========================================
  // Footer
  //==========================================

  footerContainer: {
    height: screenHeight * 0.16,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  animatedContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  indicatorWrapper: {
    alignItems: 'center',
  },

  indicatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  dot: {
    width: RFValue(10),
    height: RFValue(10),
    borderRadius: Radius.round,
    backgroundColor: 'rgba(255,255,255,0.35)',
    marginHorizontal: RFValue(5),
  },

  activeDot: {
    width: RFValue(28),
    height: RFValue(10),
    borderRadius: Radius.round,
    backgroundColor: Colors.white,
  },

  highlight: {
    marginTop: RFValue(10),
    fontSize: Typography.h4,
    color: Colors.white,
    fontWeight: '600',
    letterSpacing: 0.4,
  },
});
