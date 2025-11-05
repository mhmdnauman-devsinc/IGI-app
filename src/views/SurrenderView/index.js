import React from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import {
  Button,
  InputField,
  InterBold,
  InterRegular,
  SuccessModal,
  ValuePicker,
} from '../../components';
import {icons} from '../../assets';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {COLORS, vh} from '../../utils';
import {PreviewModal} from './components';
import FullScreenLoader from '../../components/FullScreenLoader';

const SurrenderView = ({
  agreed,
  onPressCheckBox,
  handleModalVisibliy,
  data,
  handleChange,
  form,
  showModal,
  onChangeValue,
  apiData,
  onPressClose,
  onPressProceed,
  promptImageOrCamera,
  imageLoading,
  onSelectImage,
  showPreviewModal,
  imageObject,
  loading,
  declaration,
  disclaimer,
}) => {
  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        enableOnAndroid>
        <ValuePicker
          value={form?.type}
          onPressValue={item => handleChange('type', item?.name)}
          array={data}
          label={'Surrender Type'}
          placeholder={'Select Surrender Type'}
        />
        {form?.type && (
          <>
            <InterBold style={styles.label} name={'Attach Copy of CNIC *'} />
            <TouchableOpacity
              onPress={() => promptImageOrCamera('cniC_Attachment')}
              style={styles.copyView}>
              <InterRegular
                style={styles.copyText}
                name={'Attach Copy of CNIC'}
              />
              <View style={styles.thumbnailContainer}>
                <Image style={styles.thumbnaiIcon} source={icons.thumbnail} />
              </View>
            </TouchableOpacity>
            {apiData?.cniC_Attachment?.value && (
              <Image
                style={styles.attachedImage}
                source={{uri: apiData?.cniC_Attachment?.value}}
              />
            )}
            <InterBold style={styles.label} name={'Zakat Affidavit '} />

            <TouchableOpacity
              onPress={() => promptImageOrCamera('zakatAffidavit_Attachment')}
              style={styles.copyView}>
              <InterRegular
                style={styles.copyText}
                name={'Attach Zakat Affidavit'}
              />
              <View style={styles.thumbnailContainer}>
                <Image style={styles.thumbnaiIcon} source={icons.thumbnail} />
              </View>
            </TouchableOpacity>
            {apiData?.zakatAffidavit_Attachment?.value && (
              <Image
                style={styles.attachedImage}
                source={{uri: apiData?.zakatAffidavit_Attachment?.value}}
              />
            )}

            {form?.type === 'Partial Surrender' && (
              <InputField
                onChangeText={text =>
                  onChangeValue('partialSurrenderParcentage', text)
                }
                value={apiData?.partialSurrenderParcentage?.value}
                keyboardType="number-pad"
                label={'% Allowed for Partial Surrender *'}
                placeholder={'Enter Percentage'}
              />
            )}
            <InterBold
              style={styles.detailsHeading}
              name={'Bank Account Details'.toUpperCase()}
            />

            <InputField
              value={apiData?.accountTitle?.value}
              onChangeText={text => onChangeValue('accountTitle', text)}
              label={'Account Title*'}
              placeholder={'Enter Account Ttile'}
            />
            <InputField
              keyboardType="number-pad"
              value={apiData?.accountNumber?.value}
              onChangeText={text => onChangeValue('accountNumber', text)}
              label={'Account Number*'}
              placeholder={'Enter Account Number'}
            />
            <InputField
              value={apiData?.bankName?.value}
              onChangeText={text => onChangeValue('bankName', text)}
              label={'Bank Name*'}
              placeholder={'Enter Bank Name'}
            />
            <InputField
              value={apiData?.iban?.value}
              onChangeText={text => onChangeValue('iban', text)}
              label={'IBAN*'}
              placeholder={'Enter IBAN Number'}
            />

            <View style={styles.borderedView}>
              <InterBold style={styles.disclaimerHeading} name={'Disclaimer'} />
              <InterRegular style={styles.disclaimerText} name={disclaimer} />
            </View>
            <View style={[styles.row, {marginTop: vh * 2}]}>
              <TouchableOpacity
                disabled={
                  apiData?.zakatAffidavit_Attachment?.value ? true : false
                }
                onPress={onPressCheckBox}
                style={[
                  styles.checkBoxView,
                  agreed && {backgroundColor: COLORS.buttonColor},
                ]}>
                {agreed && (
                  <Image style={styles.tickIcon} source={icons.tick} />
                )}
              </TouchableOpacity>
              <InterRegular
                style={[
                  styles.agreeText,
                  apiData?.zakatAffidavit_Attachment?.value && {
                    color: COLORS.black + '44',
                  },
                ]}
                name={declaration}
              />
            </View>
            <Button
              loading={loading}
              onPress={onPressProceed}
              name={
                form?.type == 'Partial Surrender'
                  ? 'Partial Surrender'
                  : 'Proceed'
              }
            />
            <SuccessModal
              visible={showModal}
              onRequestClose={() => handleModalVisibliy(false)}
              message={
                'Kindly submit the original policy documents.\nIf you have lost the original documents kindly\nshare the Lost Policy Form'
              }
            />
            <FullScreenLoader loading={imageLoading} />
            <PreviewModal
              imageObject={imageObject}
              onSelectImage={onSelectImage}
              onPressClose={onPressClose}
              visible={showPreviewModal}
            />
          </>
        )}
      </KeyboardAwareScrollView>
    </View>
  );
};
export default SurrenderView;
