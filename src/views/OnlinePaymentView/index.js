import React from 'react';
import {Image, ScrollView, View} from 'react-native';
import styles from './styles';
import {images} from '../../assets';
import {
  Button,
  InputField,
  InterBold,
  InterRegular,
  ValuePicker,
} from '../../components';

const OnlinePaymentView = ({
  onPressPayNow,
  loading,
  paymentTypes,
  onSelect,
  setAmount,
  selectedType,
  amount,
}) => {
  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.paddingBottom}
        showsVerticalScrollIndicator={false}>
        <Image style={styles.onlinePayment} source={images.onlinePayment} />
        <InterBold style={styles.onlineText} name={'Online Payment'} />
        <InterRegular
          style={styles.description}
          name={
            'Experience seamless online payments with our secure and convenient platform.'
          }
        />
        <ValuePicker
          value={selectedType?.name}
          onPressValue={onSelect}
          containerStyle={styles.valuePicker}
          label={'Payment Type'}
          placeholder={'--Select Payment Type--'}
          array={paymentTypes}
        />
        {selectedType?.value !== 3 && (
          <InputField
            onChangeText={setAmount}
            value={amount}
            keyboardType="number-pad"
            placeholder="Enter Amount"
            label="Amount"
          />
        )}
        <Button
          loading={loading}
          onPress={onPressPayNow}
          containerStyle={styles.btn}
          name={'Pay Now'}
        />
      </ScrollView>
    </View>
  );
};
export default OnlinePaymentView;
