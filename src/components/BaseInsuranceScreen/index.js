import React from 'react';
import {View, ScrollView, StyleSheet} from 'react-native';
import {InsuranceFlowHeader, Button} from '../';
import useInsuranceFlow from '../../hooks/useInsuranceFlow';
import {vh, vw, COLORS} from '../../utils';

const BaseInsuranceScreen = ({
  flowConfig,
  children,
  buttonText = 'Next',
  onButtonPress,
  isButtonDisabled = false,
  showButton = true,
  customHeader,
}) => {
  const {headerProps} = useInsuranceFlow(flowConfig);

  return (
    <View style={styles.container}>
      {customHeader || <InsuranceFlowHeader {...headerProps} />}
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>

      {showButton && (
        <View style={styles.buttonContainer}>
          <Button 
            name={buttonText} 
            onPress={onButtonPress} 
            disabled={isButtonDisabled} 
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: vw * 4,
    paddingTop: vh * 2,
  },
  buttonContainer: {
    paddingHorizontal: vw * 4,
    paddingVertical: vh * 2,
    backgroundColor: COLORS.white,
  },
});

export default BaseInsuranceScreen;