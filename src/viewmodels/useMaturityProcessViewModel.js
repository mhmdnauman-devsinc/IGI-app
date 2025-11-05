import {useState} from 'react';

const useMaturityProcessViewModel = () => {
  const [agreed, setAgreed] = useState(false);

  const onPressCheckBox = () => setAgreed(!agreed);

  return {
    states: {
      agreed,
    },
    function: {
      onPressCheckBox,
    },
  };
};
export default useMaturityProcessViewModel;
