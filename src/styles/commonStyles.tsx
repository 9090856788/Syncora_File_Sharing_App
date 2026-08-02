import { StyleSheet } from 'react-native';
import { Colors, screenWidth } from '../utils/Constants';

export const commonStyles = StyleSheet.create({
  baseContainer: {
    flex: 1,
  },
  container: {
    flex: 0.2,
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  img: {
    width: screenWidth * 0.3,
    height: screenWidth * 0.3,
    resizeMode: 'contain',
  },
  flexRowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  flexRowGap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
    marginTop: 16,
  },
});
