import React from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  StyleSheet,
  ImageBackground,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import Svg, {Circle, Path} from 'react-native-svg';
import {COLORS, vh, vw} from '../../utils';
import {InterSemiBold, InterRegular} from '../';
import {icons, images} from '../../assets';

const CircularProgress = ({step, totalSteps}) => {
  const progress = step / totalSteps;
  const angle = progress * 2 * Math.PI;
  const radius = 15;
  const centerX = vw * 5;
  const centerY = vw * 5;

  const endX = centerX + radius * Math.cos(angle - Math.PI / 2);
  const endY = centerY + radius * Math.sin(angle - Math.PI / 2);
  const largeArcFlag = angle > Math.PI ? 1 : 0;

  const pathData = [
    `M ${centerX} ${centerY}`,
    `L ${centerX} ${centerY - radius}`,
    `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}`,
    'Z',
  ].join(' ');

  return (
    <View style={styles.progressContainer}>
      <Svg width={vw * 10} height={vw * 10}>
        <Circle
          cx={centerX}
          cy={centerY}
          r={radius}
          fill={COLORS.white}
          opacity={0.3}
        />
        {progress > 0 && <Path d={pathData} fill={COLORS.white} />}
      </Svg>
    </View>
  );
};

const AutoInsuranceHeader = ({title = 'Motor Insurance'}) => {
  const navigation = useNavigation();
  const route = useRoute();

  const getStepInfo = () => {
    const stepMap = {
      AutoInsurance: 1,
      AutoInsuranceIntro: 2,
      InsurancePlans: 3,
      VehicleDetails: 4,
      DocumentUpload: 5,
      SurveyAppointment: 6,
      CoverNoteSuccess: 7,
    };
    return {
      currentStep: stepMap[route.name] || 1,
      totalSteps: 7,
    };
  };

  const {currentStep, totalSteps} = getStepInfo();

  return (
    <ImageBackground
      source={images.header}
      style={styles.header}
      imageStyle={styles.headerBackground}>
      <View style={styles.headerContent}>
        <View style={styles.leftSection}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}>
            <Image source={icons.generalBack} style={styles.backIcon} />
          </TouchableOpacity>

          <View style={styles.titleContainer}>
            <View style={styles.iconContainer}>
              <Image source={icons.generalCar} style={styles.carIcon} />
            </View>
            <InterSemiBold name={title} style={styles.title} />
          </View>
        </View>

        <CircularProgress step={currentStep} totalSteps={totalSteps} />
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingTop: vh * 2,
    paddingBottom: vh * 2,
    paddingHorizontal: vw * 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  headerBackground: {
    resizeMode: 'cover',
  },
  backButton: {
    width: vw * 10,
    height: vw * 10,
    borderRadius: vw * 2,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  backIcon: {
    width: vw * 5,
    height: vw * 5,
    resizeMode: 'contain',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: vw * 2,
  },
  iconContainer: {
    width: vw * 10,
    height: vw * 10,
    borderRadius: vw * 2,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: vw * 3,
  },
  carIcon: {
    width: vw * 6,
    height: vw * 6,
    resizeMode: 'contain',
  },
  title: {
    fontSize: vh * 2.2,
    color: COLORS.white,
  },
  infoButton: {
    width: vw * 10,
    height: vw * 10,
    borderRadius: vw * 5,
    borderWidth: 2,
    borderColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoIcon: {
    width: vw * 5,
    height: vw * 5,
    resizeMode: 'contain',
    tintColor: COLORS.white,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  progressContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: vw * 10,
    height: vw * 10,
  },
});

export default AutoInsuranceHeader;
