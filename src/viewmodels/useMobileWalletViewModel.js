import {COLORS} from '../utils';
const useMobileWalletViewModel = () => {
  const pieData = [
    {
      value: 80,
      color: COLORS.btn2Color,
    },
    {
      value: 20,
      color: COLORS.pieChart2,
    },
  ];
  const rewardSteps = [
    {
      text: 'Achieve weekly fitness goal.',
      bgColor: COLORS.mobileWallet,
    },
    {
      text: 'Choose Mobile Top-up rewards',
      bgColor: COLORS.mobileWallet2,
    },
    {
      text: 'Receive voucher code',
      bgColor: COLORS.mobileWallet3,
    },
    {
      text: 'Redeem on EasyTickets',
      bgColor: COLORS.mobileWallet4,
    },
  ];
  return {
    states: {
      pieData,
      rewardSteps,
    },
  };
};

export default useMobileWalletViewModel;
