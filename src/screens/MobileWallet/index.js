import React from 'react'
import useMobileWalletViewModel from '../../viewmodels/useMobileWalletViewModel';
import MobileWalletView from '../../views/MobileWalletView';

const MobileWallet = () => {
  const {states} = useMobileWalletViewModel();
  const {pieData, rewardSteps} = states;
  return (
    <MobileWalletView pieData={pieData} rewardSteps={rewardSteps} />
  )
}

export default MobileWallet