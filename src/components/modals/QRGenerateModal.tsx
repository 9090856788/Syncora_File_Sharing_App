import { ActivityIndicator, TouchableOpacity, View } from 'react-native';
import React, { FC, useEffect, useState } from 'react';
import { modalStyles } from '../../styles/modalStyles';
import Animated, {
  Easing,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import QRCode from 'react-native-qrcode-svg';
import { multiColor } from '../../utils/Constants';
import Modal from 'react-native-modal';
import CustomText from '../global/CustomText';
import Icons from '../global/Icons';

interface modalProps {
  visible: boolean;
  onClose: () => void;
}
const QRGenerateModal: FC<modalProps> = ({ visible, onClose }) => {
  const [loading] = useState(false);
  const [qrValue] = useState('kanhu');
  const shimmerTranslateX = useSharedValue(-300);

  const shimmerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shimmerTranslateX.value }],
  }));

  useEffect(() => {
    shimmerTranslateX.value = withRepeat(
      withTiming(300, {
        duration: 1500,
        easing: Easing.linear,
      }),
      -1,
      false,
    );
  }, [visible, shimmerTranslateX]);

  return (
    <Modal
      isVisible={visible}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      onBackdropPress={onClose}
      onBackButtonPress={onClose}
      animationInTiming={500}
      animationOutTiming={500}
      backdropTransitionInTiming={500}
      backdropTransitionOutTiming={500}
    >
      <View style={modalStyles.modalContainer}>
        <View style={modalStyles.qrCodeContainer}>
          {loading || qrValue === null || qrValue === '' ? (
            <View style={modalStyles.skeleton}>
              <Animated.View
                style={[modalStyles.shimmerOverlay, shimmerAnimatedStyle]}
              >
                <LinearGradient
                  colors={['#f3f3f3', '#fff', '#f3f3f3']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={modalStyles.shimmerGradient}
                >
                  <></>
                </LinearGradient>
              </Animated.View>
            </View>
          ) : (
            <QRCode
              value={qrValue}
              size={250}
              logoSize={250}
              logoBackgroundColor="#fff"
              logoMargin={2}
              logoBorderRadius={10}
              // logo={require('../../assets/images/profile2.jpg')}
              linearGradient={multiColor}
              enableLinearGradient={true}
            />
          )}
        </View>
        <View style={modalStyles.info}>
          <CustomText style={modalStyles.infoText1}>
            Ensure you're on the same Wi-Fi network.
          </CustomText>

          <CustomText style={modalStyles.infoText2}>
            Ask the sender to scan this QR code to connect and transfer files.
          </CustomText>
        </View>

        <ActivityIndicator
          size="small"
          color="#000"
          style={modalStyles.activityIndicator}
        />

        <TouchableOpacity
          onPress={() => onClose()}
          style={modalStyles.closeButton}
        >
          <Icons name="close" iconFamily="Ionicons" size={24} color="#000" />
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export default QRGenerateModal;
