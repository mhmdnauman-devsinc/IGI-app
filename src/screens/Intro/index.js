import React from 'react';
import IntroView from '../../views/IntroView';
import useIntroViewModel from '../../viewmodels/useIntroViewModel';

const Intro = () => {
  const {states, functions} = useIntroViewModel();
  const {currentValue, paginationArray} = states;
  const {onPressNext, onPressSkip} = functions;
  return (
    <IntroView
      paginationArray={paginationArray}
      onPressNext={onPressNext}
      onPressSkip={onPressSkip}
      currentValue={currentValue}
    />
  );
};
export default Intro;
