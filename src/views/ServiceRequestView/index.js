import React from 'react';
import {View, TouchableOpacity, Image} from 'react-native';
import styles from './styles';
import {
  Button,
  DatePicker,
  InputField,
  InterBold,
  InterRegular,
  ValuePicker,
  SuccessModal,
  TwoButtonModal,
  RadioButton,
  CheckBox,
  InterSemiBold,
} from '../../components';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {icons} from '../../assets';
import {PreviewModal} from './components';
import FullScreenLoader from '../../components/FullScreenLoader';
import {COLORS, vh, vw} from '../../utils';
const ServiceRequestView = ({
  data,
  onSelectValue,
  showModal,
  onPressSubmitRequest,
  message,
  handleModalVisibility,
  handleTwoButtonModalVisiblity,
  onPressYes,
  selectedSr,
  onChangeValue,
  promptImageOrCamera,
  showTwoButtonModal,
  imageObject,
  showPreviewModal,
  onPressClose,
  onSelectBene,
  onSelectImage,
  imageLoading,
  selecetdBene,
  loading,
  value,
  onPressTerms,
  scrollRef,
  selectedPolicy,
  onPressContinue,
  onPressFieldButton,
  getSrLoading,
}) => {
  const returnDataBasedOnCondition = (field, index) => {
    if (!field || !field.ControlType || !field.DataType) {
      return null;
    }

    if (field?.ControlType === 'Btn') {
      return (
        <Button
          key={index}
          onPress={() => onPressFieldButton(field)}
          name={field?.Label ?? '--'}
          containerStyle={styles.fieldButton}
        />
      );
    }

    if (
      field?.ControlType === 'text' &&
      (field?.DataType === 'Info' || field?.DataType == 'Disclaimer')
    ) {
      return (
        <View key={index} style={styles.borderedView}>
          <InterBold style={styles.disclaimerHeading} name={field?.DataType} />
          <InterRegular style={styles.disclaimerText} name={field?.Label} />
        </View>
      );
    }

    if (field?.ControlType == 'Input' && field?.DataType == 'radio') {
      return (
        <View key={index}>
          {field?.Heading && (
            <InterBold
              style={styles.labelHeading}
              key={index}
              name={field?.Heading}
            />
          )}

          <InterRegular
            style={styles.noteText}
            name={`${field?.Label} ${field?.IsMandatory ? '*' : ''}`}
          />
          {field?.DropDownValue?.map((item, __index) => (
            <RadioButton
              key={__index}
              onPressRadioButton={() => {
                onChangeValue(item, index);
              }}
              selected={field?.value == item}
              text={item}
            />
          ))}
          {field?.TextBox && field?.value == 'Yes' && (
            <InputField
              containerStyle={styles.inputContainer}
              maxLength={200}
              value={field?.inCaseOfYes}
              onChangeText={text => onChangeValue(text, index, true)}
              multiline={true}
              placeholder={`Enter Comment`}
              label={'Comment'}
            />
          )}
        </View>
      );
    }

    if (field?.ControlType == 'Input' && field?.DataType == 'checkbox') {
      return (
        <CheckBox
          onPressCheckBox={value => {
            onChangeValue(value, index);
          }}
          containerStyle={styles.checkBoxContainer}
          key={index}
          text={field?.Label}
        />
      );
    }
    if (field?.ControlType == 'Input' && field?.DataType == 'file') {
      return (
        <View key={index}>
          <InterBold
            style={styles.label}
            name={`${field?.Label} ${field?.IsMandatory ? '*' : ''}`}
          />
          <TouchableOpacity
            onPress={() => promptImageOrCamera(index)}
            style={styles.copyView}>
            <InterRegular style={styles.copyText} name={field?.Label} />
            <View style={styles.thumbnailContainer}>
              <Image style={styles.thumbnaiIcon} source={icons.thumbnail} />
            </View>
          </TouchableOpacity>
          {field?.value && (
            <Image style={styles.attachedImage} source={{uri: field?.value}} />
          )}
        </View>
      );
    }

    if (
      (field?.ControlType == 'Input' && field?.DataType !== 'date') ||
      field?.ControlType === 'TextArea'
    ) {
      return (
        <InputField
          key={index}
          containerStyle={
            field?.ControlType === 'TextArea' ? styles.inputContainer : {}
          }
          maxLength={field?.MaxLength}
          disabled={field?.IsDisabled}
          value={field?.value}
          keyboardType={
            field?.Label === 'Contact Number' || field?.Label == 'Mobile Number'
              ? 'phone-pad'
              : 'default'
          }
          onChangeText={text => onChangeValue(text, index)}
          multiline={field?.ControlType === 'TextArea'}
          placeholder={`Enter ${field?.Label}`}
          label={field?.Label}
          isMandatory={field?.IsMandatory}
          mask={
            field?.Label === 'CNIC Number'
              ? [
                  /\d/,
                  /\d/,
                  /\d/,
                  /\d/,
                  /\d/,
                  '-',
                  /\d/,
                  /\d/,
                  /\d/,
                  /\d/,
                  /\d/,
                  /\d/,
                  /\d/,
                  '-',
                  /\d/,
                ]
              : false
          }
        />
      );
    }
    if (field?.ControlType == 'Input' && field?.DataType == 'date') {
      return (
        <DatePicker
          key={index}
          disabled={field?.IsDisabled}
          value={field?.value}
          onSelectValue={value => onChangeValue(value, index)}
          label={field?.Label}
          isMandatory={field?.IsMandatory}
          placeholder={'--Select Date--'}
        />
      );
    }

    return (
      <ValuePicker
        key={index}
        value={
          typeof field?.value == 'object' ? field?.value?.name : field?.value
        }
        disabled={field?.IsDisabled}
        onPressValue={item => onChangeValue(item, index)}
        array={
          Array.isArray(field?.DropDownValue)
            ? field.DropDownValue.map(item => {
                if (typeof item === 'string') {
                  const parts = item.split('$');
                  if (parts?.length === 2) {
                    return {
                      name: parts[0]?.trim() ?? '',
                      value: parts[1]?.trim() ?? '',
                    };
                  }
                  return {name: item?.trim()};
                }

                if (
                  typeof item === 'object' &&
                  item !== null &&
                  'name' in item
                ) {
                  return item;
                }

                return {name: String(item ?? '')};
              })
            : []
        }
        placeholder={`--Select ${field?.Label}--`}
        label={`Select ${field?.Label}`}
        isMandatory={field?.IsMandatory}
      />
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.spacedContainer}>
        <KeyboardAwareScrollView
          ref={scrollRef}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.contentContainerStyle}
          showsVerticalScrollIndicator={false}
          enableOnAndroid>
          {!value && (
            <ValuePicker
              disabled={value ? true : false}
              value={selectedSr?.ServiceDescription}
              onPressValue={item => onSelectValue('SR', item)}
              array={data}
              placeholder="--Select Request--"
              label={'Select Service Request'}
              isMandatory={true}
            />
          )}
          {selectedSr?.Id == 12 && (
            <InputField
              disabled={true}
              value={selectedPolicy}
              placeholder="--Select Policy Number--"
              label={'Policy Number'}
            />
          )}
          {selectedSr?.BeneficiaryList?.length > 0 && (
            <ValuePicker
              value={selecetdBene?.name}
              onPressValue={value => onSelectBene(value)}
              array={selectedSr?.BeneficiaryList?.map(item => ({
                ...item,
                name: item?.BeneficiaryName,
              }))}
              label={'Select Beneficiary'}
              placeholder={'--Select Beneficiary--'}
            />
          )}
          {!value
            ? selectedSr?.ServiceRequestFields?.map((field, index) => {
                return returnDataBasedOnCondition(field, index);
              })
            : selectedSr?.ServiceRequestFields?.filter(
                _field => _field?.Label !== 'Comments',
              )?.map((field, index) => {
                return returnDataBasedOnCondition(field, index);
              })}

          {selectedSr?.ServiceDescription === 'Account Statement' && value && (
            <View style={styles.borderedView}>
              <InterBold style={styles.disclaimerHeading} name={'Disclaimer'} />
              <InterRegular
                style={styles.disclaimerText}
                name={
                  'If you need an account statement for a duration exceeding three months, please proceed with the request for an account statement through the services request.'
                }
              />
            </View>
          )}
        </KeyboardAwareScrollView>
        <SuccessModal
          onPressContinue={onPressContinue}
          message={message}
          visible={showModal}
          onRequestClose={() => handleModalVisibility(false)}
        />
        <TwoButtonModal
          onPressNo={() => handleTwoButtonModalVisiblity(false)}
          onPressYes={onPressYes}
          onRequestClose={handleTwoButtonModalVisiblity}
          visible={showTwoButtonModal}
        />

        <Button
          loading={loading}
          onPress={
            selectedSr?.Id == 10
              ? () => handleTwoButtonModalVisiblity()
              : () => onPressSubmitRequest()
          }
          name={value ? 'Download' : 'Submit Request'}
          containerStyle={styles.button}
        />

        {selectedSr?.Id == 11 && (
          <View style={[styles.row, {marginTop: vh, justifyContent: 'center'}]}>
            <InterRegular
              style={styles.termsAndCondition}
              name="Terms & Condition"
            />
            <TouchableOpacity onPress={onPressTerms}>
              <InterSemiBold
                style={[
                  styles.termsAndCondition,
                  {
                    marginLeft: vw * 2,
                    color: COLORS.red,
                    textDecorationLine: 'underline',
                    textTransform: 'uppercase',
                  },
                ]}
                name={'Click Here'}
              />
            </TouchableOpacity>
          </View>
        )}
      </View>
      <PreviewModal
        onSelectImage={onSelectImage}
        onPressClose={onPressClose}
        imageObject={imageObject}
        visible={showPreviewModal}
      />
      <FullScreenLoader loading={imageLoading || getSrLoading} />
    </View>
  );
};
export default ServiceRequestView;
