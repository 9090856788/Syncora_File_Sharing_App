import { Platform } from 'react-native';
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions';

export const requestPhotoPermission = async (): Promise<boolean> => {
  if (Platform.OS !== 'ios') {
    return true;
  }

  try {
    const result = await request(PERMISSIONS.IOS.PHOTO_LIBRARY);

    return result === RESULTS.GRANTED;
  } catch (error) {
    console.error('Permission Error:', error);
    return false;
  }
};
