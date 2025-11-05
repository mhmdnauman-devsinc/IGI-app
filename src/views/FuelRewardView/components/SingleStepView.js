import React from 'react';
import {Image, View} from 'react-native';
import {InterBold, InterMedium, InterSemiBold} from '../../../components';
import styles from '../styles';
import {icons} from '../../../assets';

const SingleStepView = ({title, subTitle, steps, isLast}) => {
  const StepItem = ({step}) => (
    <View style={styles.stepItem}>
      <Image source={step.icon} style={styles.stepIconLarge} />
      <InterSemiBold style={styles.stepText} name={step.text} />
    </View>
  );
  return (
    <View style={[styles.topSpace, !isLast && styles.border]}>
      <View style={[styles.center, styles.topSpace]}>
        <InterBold style={styles.blueHeadingText} name={title.line1} />
        <InterBold style={styles.pinkHeadingText} name={title.line2} />
        {subTitle && (
          <InterMedium style={styles.subHeadingText} name={subTitle} />
        )}
      </View>

      {steps.map((step, index) =>
        index % 2 === 0 ? (
          <View key={index} style={styles.stepRow}>
            <StepItem step={step} />
            {steps[index + 1] && (
              <>
                <Image source={icons.arrow} style={styles.arrowIcon} />
                <StepItem step={steps[index + 1]} />
              </>
            )}
          </View>
        ) : null,
      )}
    </View>
  );
};

export default SingleStepView;
