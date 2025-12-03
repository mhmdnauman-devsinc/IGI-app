import {useState, useEffect, useCallback} from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';
import {useDispatch} from 'react-redux';

const useInsuranceFlow = (flowConfig) => {
  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useDispatch();
  
  const {
    flowType,
    steps,
    resetAction,
    icon,
    title,
  } = flowConfig;

  const getCurrentStepInfo = useCallback(() => {
    const currentStepIndex = steps.findIndex(step => step.screenName === route.name);
    return {
      currentStep: currentStepIndex + 1,
      totalSteps: steps.length,
      stepConfig: steps[currentStepIndex] || steps[0],
    };
  }, [route.name, steps]);

  const [stepInfo, setStepInfo] = useState(getCurrentStepInfo());

  useEffect(() => {
    setStepInfo(getCurrentStepInfo());
  }, [getCurrentStepInfo]);

  const navigateToNextStep = useCallback(() => {
    const currentIndex = steps.findIndex(step => step.screenName === route.name);
    const nextStep = steps[currentIndex + 1];
    
    if (nextStep) {
      navigation.navigate(nextStep.screenName);
    }
  }, [navigation, route.name, steps]);

  const navigateToPreviousStep = useCallback(() => {
    const currentIndex = steps.findIndex(step => step.screenName === route.name);
    const previousStep = steps[currentIndex - 1];
    
    if (previousStep) {
      navigation.navigate(previousStep.screenName);
    } else {
      navigation.goBack();
    }
  }, [navigation, route.name, steps]);

  const resetFlow = useCallback(() => {
    if (resetAction) {
      dispatch(resetAction());
    }
  }, [dispatch, resetAction]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', (e) => {
      if (e.data.action.type === 'GO_BACK' || e.data.action.type === 'POP') {
        resetFlow();
      }
    });

    return unsubscribe;
  }, [navigation, resetFlow]);

  const headerProps = {
    title,
    icon,
    currentStep: stepInfo.currentStep,
    totalSteps: stepInfo.totalSteps,
    onBackPress: navigateToPreviousStep,
  };

  return {
    stepInfo,
    headerProps,
    navigateToNextStep,
    navigateToPreviousStep,
    resetFlow,
  };
};

export default useInsuranceFlow;