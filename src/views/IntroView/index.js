import React from 'react';
import {Image, View} from 'react-native';
import styles from './styles';
import {InterBold, InterRegular} from '../../components';
import Button from '../../components/Button';
import {TouchableOpacity} from 'react-native-gesture-handler';

const IntroView = ({
  onPressNext,
  currentValue,
  paginationArray,
  onPressSkip,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onPressSkip} style={styles.skipContainer}>
        <InterRegular style={styles.skipText} name={'Skip'} />
      </TouchableOpacity>
      <View style={styles.centerAligned}>
        <Image
          style={styles.introImage}
          source={paginationArray[currentValue]?.image}
        />
      </View>
      <View style={styles.row}>
        {paginationArray?.map((box, index) =>
          box?.index == currentValue ? (
            <View key={index} style={styles.outlinedContainer}>
              <View style={styles.centeredBox}></View>
            </View>
          ) : (
            <View key={index} style={styles.roundBox}></View>
          ),
        )}
      </View>
      <InterBold
        style={styles.headingText}
        name={paginationArray[currentValue]?.heading}
      />
      <InterRegular
        style={styles.description}
        name={paginationArray[currentValue]?.description}
      />
      <Button onPress={onPressNext} showNextIcon={true} name="Next" />
    </View>
  );
};

export default IntroView;
