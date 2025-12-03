import React from 'react';
import {View, StyleSheet, Text} from 'react-native';
import {InputField, ValuePicker} from '../';
import {vh, COLORS} from '../../utils';
const DynamicFormField = ({field, formData, formErrors, onValueChange}) => {
  const {FieldName, FieldLabel, FieldType, IsMandatory} = field;
  const rawValue = formData[FieldName];
  const value = typeof rawValue === 'string' ? rawValue : (rawValue || '');
  const error = formErrors?.[FieldName];

  const getDropdownDisplayValue = () => {
    if (!value || !field.DropdownOptions) return '';
    const stringValue = String(value);
    const option = field.DropdownOptions.find(opt => opt.Code === stringValue);
    return option ? option.Name : stringValue;
  };

  const renderField = () => {
    switch (FieldType) {
      case 'Dropdown':
        return (
          <View>
            <ValuePicker
              label={FieldLabel}
              placeholder={`Select ${FieldLabel}`}
              value={getDropdownDisplayValue()}
              array={
                field.DropdownOptions?.map(opt => ({
                  name: opt.Name,
                  value: opt.Code,
                })) || []
              }
              onPressValue={item => {
                onValueChange(FieldName, item.value);
              }}
              isMandatory={IsMandatory}
            />
            {error && <Text style={styles.errorText}>{error}</Text>}
          </View>
        );

      case 'Number':
        return (
          <View>
            <InputField
              label={FieldLabel}
              placeholder={`Enter ${FieldLabel}`}
              value={String(value)}
              onChangeText={text => onValueChange(FieldName, text)}
              keyboardType="numeric"
              required={IsMandatory}
            />
            {error && <Text style={styles.errorText}>{error}</Text>}
          </View>
        );

      case 'Text':
      default:
        return (
          <View>
            <InputField
              label={FieldLabel}
              placeholder={`Enter ${FieldLabel}`}
              value={String(value)}
              onChangeText={text => onValueChange(FieldName, text)}
              required={IsMandatory}
            />
            {error && <Text style={styles.errorText}>{error}</Text>}
          </View>
        );
    }
  };

  return <View style={styles.container}>{renderField()}</View>;
};

const styles = StyleSheet.create({
  container: {
    marginBottom: vh * 2,
  },
  errorText: {
    color: COLORS.red || '#FF0000',
    fontSize: vh * 1.2,
    marginTop: vh * 0.5,
    marginLeft: vh * 0.5,
  },
});

export default DynamicFormField;
