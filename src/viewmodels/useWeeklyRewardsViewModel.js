import {icons, images} from '../assets';

const useWeeklyRewardsViewModel = () => {
  const rewards = [
    {
      title: 'Easy Tickets',
      icon: images.easytickets,
      content: [
        'On completion (achievement) of the weekly Active Reward goal, the Member will have the option to select an Easy Tickets voucher as their reward.',
        'The voucher will be for a 50% discount off a cinema ticket booking with Easy Tickets.',
        'This voucher is only valid for 1 ticket, any subsequent ticket(s) will be bought at full price.',
        'The vouchers will have a 4 week expiry from the date of issue.',
        'There will be a link on the Vitality Active App to take the Member to the Easy Tickets app to make a booking.',
        'If the Member has not yet installed the Easy Tickets app the user will be taken to the app store to download the Easy Tickets app.',
        'The user will need to enter the voucher code on the Easy Tickets app to avail the discount.',
      ],
    },
    {
      title: 'Easy Tickets\nMobile Top Up',
      icon: images.easyticketsLogo,
      content: [
        'On completion (achievement) of the weekly Active Reward goal, the Member will have the option to select an Easy Tickets Mobile Top Up voucher as their reward.',
        'The reward consists of a PKR 500 mobile voucher that can be credited to any GSM network based mobile number within Pakistan.',
        'The vouchers will have a 4 week expiry from the date of issue.',
        'There will be a link on the Vitality Active App to take the Member to the Easy Tickets app.',
        'If the Member has not yet installed the Easy Tickets app the user will be taken to the app store to download the Easy Tickets app.',
        'The user will need to enter the voucher code when purchasing their required mobile top up (voice or data) via the Easy Tickets Mobile Credit Purchase functionality within the Easy Tickets Mobile App (or website).',
      ],
    },
    {
      title: 'FoodPanda',
      icon: images.foodpanda,
      content: [
        'On completion (achievement) of the weekly Active Reward goal, the Member will have the option to select a FoodPanda voucher as their reward.',
        'The voucher will be for a PKR 500 discount off a FoodPanda order at select restaurants',
        'Each voucher will be valid from 4 to 6 weeks.',
        'On selection of a FoodPanda as the Active Reward, the Member will receive a FoodPanda voucher code on the Vitality Active app.',
        'There will also be a link on the Vitality Active App to take the user to the FoodPanda website/app to redeem the voucher.',
        'The user will need to enter the voucher code on FoodPanda website/app to access the discount.',
      ],
    },

    {
      title: 'Fuel Rewards',
      icon: icons.parco,
      content: [
        'Achieve your weekly activity target',
        'Choose the Total Parco Fuel Voucher as your reward',
        'Redeem your voucher though Gift Voucher option inside Infini app',
        'Pay via the Infini app at any Total Parco fuel station',
        'Each voucher is valid for four weeks and can be used once',
        'Accumulate multiple vouchers for even bigger savings!',
      ],
    },
  ];

  return {
    states: {
      rewards,
    },
  };
};

export default useWeeklyRewardsViewModel;
