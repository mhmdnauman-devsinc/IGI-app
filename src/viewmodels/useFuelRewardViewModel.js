import {useNavigation} from '@react-navigation/native';
import {icons} from '../assets';
import {pages_base_url} from '../api/config';

const useFuelRewardViewModel = () => {
  const navigation = useNavigation();

  const earnPoints = [
    {
      title: {
        line1: 'How To Redeem INFINI',
        line2: 'Fuel Reward Voucher',
        sub: "Let's Turn Your Points Into Bigger Rewards!",
      },
      steps: [
        {
          icon: icons.vitality,
          text: '1. Open The Vitality App & Click The Reward Screen',
        },
        {
          icon: icons.integratedBenefits,
          text: '2. Click On The Existing Reward Selection',
        },
        {icon: icons.fuelRewards, text: '3. Select The Fuel Reward'},
        {
          icon: icons.copyLink,
          text: '4. Copy The Voucher Code & Click On The Visit Website',
        },
      ],
    },
    {
      title: {
        line1: 'Generate Pin Process',
        line2: '(Onetime Pin Generation)',
      },
      steps: [
        {
          icon: icons.infiniLogo,
          text: '1. Install "INFINI" App & Signup To The App',
        },
        {
          icon: icons.generatePin,
          text: '2. Click On Generate Pin To Generate The Pin Code',
        },
        {
          icon: icons.pinCode,
          text: '3. Input Required Details & Generate Pin Code',
        },
        {
          icon: icons.success,
          text: '4. Click On Proceed & Pin Will Generated Successfully',
        },
      ],
    },
    {
      title: {
        line1: 'How To Add INFINI',
        line2: 'Fuel Reward Voucher',
        sub: "Let's Turn Your Points Into Bigger Rewards!",
      },
      steps: [
        {icon: icons.gift, text: '1. Click on Gift Vouchers Button'},
        {
          icon: icons.VoucherCode,
          text: '2. Click on Enter Voucher Code Button',
        },
        {icon: icons.discount, text: '3. Enter Voucher Code & Click on Redeem'},
        {
          icon: icons.folder,
          text: '4. Voucher Amount Added  Successfully in The Wallet',
        },
      ],
    },
    {
      title: {
        line1: 'How To Redeem INFINI',
        line2: 'Fuel Reward Voucher',
      },
      steps: [
        {icon: icons.database, text: '1. Click on The QR Payment  Button'},
        {
          icon: icons.scan,
          text: '2. Enter PIN -> You Will Receive The QR Code',
        },
        {
          icon: icons.fuelRewards,
          text: '3. Provide The QR Code to Total Parco Pump They Will Scan The Code',
        },
        {
          icon: icons.circleSuccess,
          text: '4. Payment Transferred Successfully',
        },
      ],
    },
  ];

  const onPressTerms = () => {
    let obj = {
      link: pages_base_url + 'fuelRewardsTerms&Conditions',
      title: 'Terms and Conditions',
    };
    navigation.navigate('WebView', obj);
  };
  return {
    states: {
      earnPoints,
    },
    functions: {
      onPressTerms,
    },
  };
};

export default useFuelRewardViewModel;
