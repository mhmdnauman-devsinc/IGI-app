import React from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import styles from './style';
import {
  Button,
  CheckBox,
  InputField,
  InterBold,
  InterMedium,
  InterRegular,
  NoDataView,
  SuccessModal,
  ValuePicker,
} from '../../components';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {COLORS, vh} from '../../utils';
import FullScreenLoader from '../../components/FullScreenLoader';
import {icons} from '../../assets';
import {TermsAndConditionsModal} from './comonents';

const FundSwitchingView = ({
  policies,
  hanldeValues,
  formData,
  utilizedFunds,
  fundsLoading,
  onPressAddMore,
  calculatePercentage,
  handleUtilizationValues,
  availableFunds,
  onPressClose,
  onPressSubmit,
  loading,
  showModal,
  handleModalVisibility,
  message,
  onPressContinue,
  handleCheckBox,
  handleTermsModal,
  showTermsCondition,
}) => {
  return (
    <View style={styles.mainContainer}>
      <KeyboardAwareScrollView
        enableOnAndroid
        showsVerticalScrollIndicator={false}>
        <ValuePicker
          onPressValue={value =>
            hanldeValues('basePolicy', value?.policyNumber)
          }
          value={formData?.basePolicy}
          array={policies}
          placeholder="--Select Policy--"
          label={'Select Policy'}
          isMandatory={true}
        />

        {utilizedFunds?.length > 0 ? (
          <View>
            <View
              style={[
                styles.boxView,
                {
                  backgroundColor:
                    calculatePercentage() == 100
                      ? COLORS.green + '22'
                      : COLORS.red + '22',
                },
              ]}>
              <Image
                style={[
                  styles.infoIcon,
                  {
                    tintColor:
                      calculatePercentage() == 100 ? COLORS.green : COLORS.red,
                  },
                ]}
                source={icons.info}
              />
              <InterBold
                style={[
                  styles.totalPercentage,
                  {
                    color:
                      calculatePercentage() == 100 ? COLORS.green : COLORS.red,
                  },
                ]}
                name={`${calculatePercentage()}/100 entered`}
              />
            </View>
            <View style={styles.borderedView}>
              <InterBold style={styles.disclaimerHeading} name={'Disclaimer'} />
              <InterRegular
                style={styles.disclaimerText}
                name={
                  'Please make sure that the overall percentage is equal to 100%.'
                }
              />
            </View>
            {utilizedFunds?.map((fund, index) => (
              <View key={index} style={styles.inputFeildsRow}>
                <ValuePicker
                  value={fund?.fundName}
                  label="Fund Name"
                  onPressValue={obj =>
                    handleUtilizationValues(index, 'fundName', obj?.name)
                  }
                  array={availableFunds?.map(item => ({name: item}))}
                  placeholder={'Select Fund'}
                  parentContainerStyle={[
                    styles.inputContainer,
                    {marginBottom: vh * 1.5},
                  ]}
                />
                <InputField
                  value={fund?.percentage}
                  label="Allocated Percentage"
                  onChangeText={text =>
                    handleUtilizationValues(index, 'percentage', text)
                  }
                  keyboardType="numbe-pad"
                  placeholder={'Enter %'}
                  parentContainerStyle={styles.inputContainer}
                />
                <TouchableOpacity
                  onPress={onPressClose}
                  style={styles.closeView}>
                  <Image style={styles.close} source={icons.close} />
                </TouchableOpacity>
              </View>
            ))}
            <TouchableOpacity onPress={onPressAddMore} style={styles.plusIcon}>
              <Image style={styles.addIconStyle} source={icons.addIcon} />
              <InterMedium style={styles.addMoreText} name={'Add More'} />
            </TouchableOpacity>
            <InputField
              value={formData?.comments}
              maxLength={200}
              onChangeText={text => hanldeValues('comments', text)}
              multiline
              containerStyle={styles.multilineInput}
              label={'Comments'}
              placeholder={'Add your comments'}
            />
            <CheckBox
              onPressPart2={() => handleTermsModal(true)}
              onPressCheckBox={text => handleCheckBox(text)}
              isHyperLink
              textPart2={'TERMS & CONDITIONS'}
              textPart1={'I agree to the'}
            />

            <Button
              onPress={onPressSubmit}
              disabled={calculatePercentage() != 100}
              name={'Submit'}
            />
          </View>
        ) : (
          formData?.basePolicy &&
          !fundsLoading && <NoDataView imageStyle={styles.noDataIcon} />
        )}
        <TermsAndConditionsModal
          onPressClose={() => handleTermsModal(false)}
          visible={showTermsCondition}
        />
        <FullScreenLoader loading={fundsLoading || loading} />
        <SuccessModal
          message={message}
          onRequestClose={() => handleModalVisibility(false)}
          visible={showModal}
          onPressContinue={onPressContinue}
        />
      </KeyboardAwareScrollView>
    </View>
  );
};

export default FundSwitchingView;
