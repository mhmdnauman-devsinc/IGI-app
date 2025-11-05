import React from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import styles from '../styles';
import {InterBold, InterRegular} from '../../../components';
import {icons} from '../../../assets';
import {vw} from '../../../utils';

const SingleQuestionView = ({
  answer,
  question,
  onPressQuestion,
  selectedIndex,
  index,
}) => {
  const FontWiseWrapper = selectedIndex == index ? InterBold : InterRegular;
  return (
    <View style={styles.shadowView}>
      <View style={styles.questionContainer}>
        <FontWiseWrapper style={styles.questionText} name={question} />
        <TouchableOpacity
          onPress={() => onPressQuestion(index)}
          style={styles.plusContainer}>
          <Image
            style={
              selectedIndex == index
                ? {height: '90%', width: '90%'}
                : styles.plusIcon
            }
            source={selectedIndex == index ? icons.arrowUp : icons.arrowDown}
          />
        </TouchableOpacity>
      </View>
      {selectedIndex === index && (
        <InterRegular style={styles.answerText} name={answer} />
      )}
    </View>
  );
};
export default SingleQuestionView;
