import React from 'react';
import OnlinePaymentView from '../../views/OnlinePaymentView';
import useOnlinePaymentViewModel from '../../viewmodels/useOnlinePaymentViewModel';

const OnlinePayment = ({route}) => {
  const {functions, states} = useOnlinePaymentViewModel({route});
  const {onPressPayNow, onSelect, setAmount} = functions;
  const {loading, paymentTypes, amount, selectedType} = states;
  return (
    <OnlinePaymentView
      paymentTypes={paymentTypes}
      onPressPayNow={onPressPayNow}
      loading={loading}
      amount={amount}
      selectedType={selectedType}
      onSelect={onSelect}
      setAmount={setAmount}
    />
  );
};
export default OnlinePayment;
