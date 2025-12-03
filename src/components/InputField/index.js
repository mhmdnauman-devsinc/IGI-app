import React, {useState} from 'react';
import {
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {COLORS, vh, vw} from '../../utils';
import {fonts} from '../../assets/fonts';
import {InterBold} from '../index';
import {icons} from '../../assets';
import MaskInput from 'react-native-mask-input';

const InputField = React.forwardRef(
  (
    {
      label,
      labelStyle,
      placeholder,
      containerStyle,
      inputStyle,
      value,
      onSubmitEditing,
      onChangeText,
      keyboardType,
      returnKeyType,
      multiline,
      secureTextEntry = false,
      maxLength,
      autoFocus = false,
      isMandatory = false,
      disabled = false,
      mask = false,
      parentContainerStyle,
      autoCapitalize,
    },
    ref,
  ) => {
    const Input = mask ? MaskInput : TextInput;
    const [showPassword, setShowPassword] = useState(secureTextEntry);
    const [isFocused, setIsFocused] = useState(false);
    return (
      <View style={[styles.parentContainer, parentContainerStyle]}>
        {label && (
          <InterBold
            style={[
              styles.label,
              labelStyle,
              disabled && {color: COLORS.black + '44'},
            ]}
            name={`${label} ${isMandatory ? '*' : ''}`}
          />
        )}
        <View
          style={[
            styles.container,
            containerStyle,
            isFocused && styles.focusedContainer,
          ]}>
          <Input
            ref={ref}
            autoFocus={autoFocus}
            keyboardType={keyboardType}
            multiline={multiline}
            maxLength={maxLength}
            style={[
              styles.textInput,
              inputStyle,
              disabled && {color: COLORS.black + '55'},
            ]}
            placeholder={placeholder}
            placeholderTextColor={
              disabled ? COLORS.black + '44' : COLORS.black + '88'
            }
            value={value}
            editable={!disabled}
            onSubmitEditing={onSubmitEditing}
            onChangeText={onChangeText}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            secureTextEntry={showPassword}
            returnKeyType={returnKeyType}
            mask={mask}
            textAlignVertical={multiline ? 'top' : 'auto'}
            autoCapitalize={autoCapitalize}
          />
          {secureTextEntry && (
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.iconView}>
              <Image
                style={styles.eyeIcon}
                source={showPassword ? icons.eyeClosed : icons.eyeOpen}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  },
);
export default InputField;

const styles = StyleSheet.create({
  parentContainer: {
    width: '100%',
  },
  container: {
    flexDirection: 'row',
    marginVertical: vh * 1.5,
    width: '100%',
    height: vh * 7,
    borderWidth: 1,
    borderRadius: vw * 2,
    paddingHorizontal: vw * 2,
    borderColor: COLORS.inputBorder,
  },
  focusedContainer: {
    borderColor: COLORS.pinkButton,
  },
  label: {
    fontSize: vh * 1.55,
    textAlign: 'left',
    marginTop: vh,
  },
  textInput: {
    width: '85%',
    height: '100%',
    fontSize: vh * 1.55,
    color: COLORS.black,
    fontFamily: fonts.inter.regular,
  },
  iconView: {
    width: '15%',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  },
  eyeIcon: {
    width: '40%',
    height: '40%',
    resizeMode: 'contain',
  },
});
