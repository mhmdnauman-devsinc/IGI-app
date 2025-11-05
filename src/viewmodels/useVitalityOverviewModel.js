import {useCallback, useState} from 'react';
import {icons} from '../assets';
import {useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';
import {post} from '../api/fetchHelpers';
import {endpoints} from '../api/config';
import {formatCurrency} from '../utils';
const useVitalityOverviewModel = () => {
  const {selectedPolicy, selectedPolicyObject} = useSelector(
    state => state.general,
  );
  const [vitailityData, setVitalityData] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await post(
        endpoints.integratedBenefit.vitailityOverView,
        selectedPolicy,
        false,
      );
      if (res?.data?.data?.length > 0) {
        setVitalityData(res?.data?.data[0]);
      }
    } catch (e) {
      setVitalityData(null);
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, []),
  );

  const statusYears = [
    {
      label: '1st Year',
      value: vitailityData?.overallStatus1stYear ?? '--',
      icon: icons.statusYearCardIcon,
    },
    {
      label: '2nd Year',
      value: vitailityData?.overallStatus2ndYear ?? '--',
      icon: icons.statusYearCardIcon,
    },
    {
      label: '3rd Year',
      value: vitailityData?.overallStatus3rdYear ?? '--',
      icon: icons.statusYearCardIcon,
    },
    {
      label: '4th Year',
      value: vitailityData?.overallStatus4thYear ?? '--',
      icon: icons.statusYearCardIcon,
    },
    {
      label: '5th Year',
      value: vitailityData?.overallStatus5thYear ?? '--',
      icon: icons.statusYearCardIcon,
    },
  ];
  const vouchers = [
    {
      icon: icons.voucherTicket,
      text: 'Easy Ticket Cinema Voucher Count',
      textBold: `${vitailityData?.easyTicketCenimaVoucherCount} voucher`,
    },
    {
      icon: icons.fuelStation,
      text: 'Fuel Rewards Count',
      textBold: `${vitailityData?.fuelRewardCount} vouchers`,
    },
    {
      icon: icons.foodPanda,
      text: 'Foodpanda Voucher Count',
      textBold: `${vitailityData?.foodpandaVoucherCount} vouchers`,
    },
    {
      icon: icons.mobileTopup,
      text: 'Mobile Top-up Voucher Count',
      textBold: `${vitailityData?.mobileTopupVoucherCount} vouchers`,
    },
    {
      icon: icons.totalVouchers,
      text: 'Total Voucher Count',
      textBold: `${vitailityData?.totalVoucherCount} vouchers`,
    },

    {
      icon: icons.cashBack,
      text: 'Cashback Earned',
      textBold: formatCurrency(vitailityData?.cashbackEarned) ?? '--',
    },
  ];

  const financialStatusCards = [
    {
      icon: icons.sumAssured,
      text:
        selectedPolicyObject?.company === 'Takaful'
          ? 'Sum Covered'
          : 'Sum-Assured (Coverage/Face Amount)',
      textBold: formatCurrency(vitailityData?.sumassured) ?? '--',
    },
    {
      icon: icons.basicPremium,
      text:
        selectedPolicyObject?.company === 'Takaful'
          ? 'Basic Contribution'
          : 'Basic Premium',
      textBold: formatCurrency(vitailityData?.basicPremium) ?? '--',
    },
    {
      icon: icons.annualPremium,
      text:
        selectedPolicyObject?.company === 'Takaful'
          ? 'Annual Contribution '
          : 'Annual Premium',
      textBold: formatCurrency(vitailityData?.annualPremium) ?? '--',
    },
    {
      icon: icons.paymentMode,
      text: 'Payment Mode',
      textBold: vitailityData?.paymentMode ?? '--',
    },

    {
      icon: icons.cashValue,
      text:
        selectedPolicyObject?.company === 'Takaful'
          ? 'PIA Value'
          : 'Cash Value',
      textBold: formatCurrency(vitailityData?.cashValue) ?? '--',
    },
    {
      icon: icons.faceAmount,
      text: `Face Amount Multiple (Basic ${
        selectedPolicyObject?.company === 'Takaful' ? 'Contribution' : 'Premium'
      } x Coverage /Face Amount)`,
      textBold: vitailityData?.faceAmountMultiple
        ? vitailityData?.faceAmountMultiple.toFixed(0)
        : '0',
    },

    {
      icon: icons.totalBenefitAmount,
      text: 'Total Benefit Amount Vouchers + Integrated Benefits + Cashback',
      textBold: formatCurrency(vitailityData?.totalBenefitAmount) ?? '--',
    },
  ];

  const header = [
    {name: 'Overall Status Year', key: 'OverallStatusYear'},
    {name: 'Benefit Amount', key: 'BenefitAmount'},
    {name: 'Status', key: 'Status'},
  ];

  const data = [
    {
      OverallStatusYear: '1st Year',
      Status: vitailityData?.overallStatus1stYear ?? '--',
      BenefitAmount:
        formatCurrency(vitailityData?.integratedBenefit1stYear) ?? '--',
    },
    {
      OverallStatusYear: '2nd Year',
      Status: vitailityData?.overallStatus2ndYear ?? '--',
      BenefitAmount:
        formatCurrency(vitailityData?.integratedBenefit2ndYear) ?? '--',
    },
    {
      OverallStatusYear: '3rd Year',
      Status: vitailityData?.overallStatus3rdYear ?? '--',
      BenefitAmount:
        formatCurrency(vitailityData?.integratedBenefit3rdYear) ?? '--',
    },

    {
      OverallStatusYear: '4th Year',
      Status: vitailityData?.overallStatus4thYear ?? '--',
      BenefitAmount:
        formatCurrency(vitailityData?.integratedBenefit4thYear) ?? '--',
    },

    {
      OverallStatusYear: '5th Year',
      Status: vitailityData?.overallStatus5thYear ?? '--',
      BenefitAmount:
        formatCurrency(vitailityData?.integratedBenefit5thYear) ?? '--',
    },
  ];

  return {
    states: {
      header,
      data,
      loading,
      vouchers,
      statusYears,
      financialStatusCards,
      vitailityData,
      selectedPolicyObject,
    },
  };
};
export default useVitalityOverviewModel;
