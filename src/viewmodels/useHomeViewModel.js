/* eslint-disable react-hooks/exhaustive-deps */
import {useNavigation} from '@react-navigation/native';
import {icons} from '../assets';
import {useDispatch, useSelector} from 'react-redux';
import {useEffect, useMemo, useRef, useState} from 'react';
import {get, post} from '../api/fetchHelpers';
import {endpoints} from '../api/config';
import {Toast, getMessage} from '../api/APIHelpers';
import {formatCurrency} from '../utils';
import moment from 'moment';
import {Animated, Easing, InteractionManager} from 'react-native';
import {Linking} from 'react-native';
import {setShowSplash} from '../redux/authSlice';

const useHomeViewModel = () => {
  const dispatch = useDispatch();
  const [policyData, setPolicyData] = useState(null);
  const [loading, setLoading] = useState(false);
  const {selectedPolicy, selectedPolicyObject} = useSelector(
    state => state.general,
  );
  const vitalityMember = selectedPolicyObject?.vitalityMember;

  useEffect(() => {
    if (!vitalityMember && isCardFlipped) {
      flipCard();
    }
  }, [vitalityMember]);

  const vitalityCardData = useMemo(() => {
    return {
      insurerCode: policyData?.vitalityMembership?.insurerCode ?? '--',
      vitalityStatus: policyData?.vitalityMembership?.pointStatus ?? '--',
      points: policyData?.vitalityMembership?.totalCurrentPoints ?? '--',
      vitalityAge: policyData?.vitalityMembership?.vitalityAge ?? '--',
      engagementStatus: policyData?.vitalityMembership?.registrationDate
        ? 'Engaged'
        : 'Unengaged',
      startDate: policyData?.vitalityMembership?.currentVitalityStartDate
        ? moment(
            policyData?.vitalityMembership?.currentVitalityStartDate,
            'YYYY-MM-DD',
          ).format('DD/MM/YYYY')
        : '--',
      endDate: policyData?.vitalityMembership?.currentVitalityStartEnd
        ? moment(
            policyData?.vitalityMembership?.currentVitalityStartEnd,
            'YYYY-MM-DD',
          ).format('DD/MM/YYYY')
        : '--',
    };
  }, [policyData]);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [showVitalityCard, setShowVitalityCard] = useState(false);
  const [cardHeight, setCardHeight] = useState(0);
  const rotation = useRef(new Animated.Value(0)).current;

  const flipCard = () => {
    if (!isCardFlipped) {
      setShowVitalityCard(true);
    }
    Animated.timing(rotation, {
      toValue: isCardFlipped ? 0 : 180,
      duration: 600,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start(() => {
      setIsCardFlipped(prev => !prev);
      if (isCardFlipped) {
        setShowVitalityCard(false);
      }
    });
  };
  const frontAnimatedStyle = {
    transform: [
      {perspective: 1000},
      {
        rotateY: rotation.interpolate({
          inputRange: [0, 180],
          outputRange: ['0deg', '180deg'],
        }),
      },
    ],
  };

  const backAnimatedStyle = {
    transform: [
      {perspective: 1000},
      {
        rotateY: rotation.interpolate({
          inputRange: [0, 180],
          outputRange: ['180deg', '360deg'],
        }),
      },
    ],
  };

  const onLayoutCard = event => {
    setCardHeight(event.nativeEvent.layout.height);
  };

  let showAccountStatement = [
    'Single Premium Universal',
    'Single Premium Universal AVAP',
  ].includes(selectedPolicyObject?.productName.trimEnd())
    ? false
    : true;
  const navigation = useNavigation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [banners, setBanners] = useState([]);
  const closeModal = () => setIsModalOpen(false);
  useEffect(() => {
    loadData();
  }, [selectedPolicy]);

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await post(
        endpoints.policies.policiyDetail,
        selectedPolicy,
        false,
      );
      if (res?.success) {
        setPolicyData(res?.data);
      } else {
        throw new Error(res?.message);
      }
    } catch (e) {
      Toast.error(getMessage(e));
    } finally {
      setLoading(false);
    }
  };

  const detailsArray = [
    {
      id: 1,
      fieldName: 'Owner Name',
      value: policyData?.policyOwnerName ?? '--',
    },
    {
      id: 5,
      fieldName: 'Loan Amount',
      value: formatCurrency(policyData?.loanAmount) ?? 'N/A',
    },
    {id: 2, fieldName: 'Agent Name', value: policyData?.agentName ?? '--'},
    {
      id: 6,
      fieldName:
        selectedPolicyObject?.company === 'Takaful'
          ? 'Contribution Amount'
          : 'Premium Amount',
      value: formatCurrency(policyData?.modalPremium) ?? '--',
    },
    {
      id: 3,
      fieldName:
        selectedPolicyObject?.company == 'Takaful'
          ? 'Membership Status'
          : 'Policy Status',
      value: policyData?.policyStatus ?? '--',
    },
    {
      id: 3,
      fieldName: 'CNIC Expiry',
      value: policyData?.cnicExpiry
        ? moment(policyData?.cnicExpiry, 'YYYYMMDD').format('DD MMM YYYY')
        : 'Invalid Date',
    },
  ];

  const dashboardData = [
    {
      id: 1,
      name: 'Supplementary \n Benefits',
      to: 'SupplementaryDetails',
      icon: icons.supp,
    },
    {id: 2, name: 'Personal \n Info', to: 'PersonalInfo', icon: icons.personal},
    {
      id: 3,
      name: 'Beneficiary \n Details',
      to: 'BeneficiaryDetails',
      icon: icons.benDetails,
    },
    {
      id: 4,
      name: 'Book an \n Appointment',
      to: 'BookAppointment',
      icon: icons.bookAppt,
    },
    {
      id: 5,
      name: 'Online \n Payment',
      to: 'PaymentProcedure',
      icon: icons.onlinePayment,
    },
    {
      id: 6,
      to: 'PremiumHistory',
      name:
        selectedPolicyObject?.company == 'Takaful'
          ? 'Contribution \n History'
          : 'Premium \n History',
      icon: icons.premiumHistory,
    },
    {
      id: 7,
      name: 'Service \n Request',
      to: 'ServiceRequest',
      icon: icons.serviceRequest,
    },
    {
      id: 8,
      name: 'Complaint \n Management',
      to: 'ComlainManagment',
      icon: icons.complain,
    },
    showAccountStatement && {
      id: 9,
      name: 'Account \n Statement',
      to: 'ServiceRequest',
      params: 'Account Statement',
      icon: icons.accountStatement,
    },
    {
      id: 10,
      name: 'Funds \n Switching',
      to: 'FundsSwitching',
      icon: icons.fundSwitching,
    },
    {
      id: 10,
      name:
        selectedPolicyObject?.company === 'Takaful'
          ? 'Contribution Confirmation Letter'
          : 'Premium Confirmation Letter',
      to: 'PremiumConfirmationLetter',
      icon: icons.premiumConfirmation,
    },
  ].filter(Boolean);

  const vitalityBenefits = [
    {
      name: 'Integrated\nBenefit',
      icon: icons.integratedBenefits,
      to: 'IntegratedBenefits',
    },
    {name: 'Cash\nBack', icon: icons.cashBack, to: 'Cashbacks'},
    {
      name: 'Vitality\nVouchers',
      icon: icons.vitalityVouchers,
      to: 'VitalityVouchers',
    },
    {name: 'Ziara', icon: icons.ziara, to: 'Ziara'},
    // {name: 'Emirates', icon: icons.emirates, to: 'Emirates'},
    {name: 'TriFit', icon: icons.trifit, to: 'TriFit'},
    // {name: 'Mobile\nWallet', icon: icons.mobileWallet, to: 'MobileWallet'},
    {name: 'Fuel\nRewards', icon: icons.fuelRewards, to: 'FuelReward'},
    {
      name: 'Vitality\nOverview',
      icon: icons.vitalityOverview,
      to: 'VitalityOverview',
    },
  ];
  const onPressMenuItem = (screen, params) => {
    if (screen) {
      if (params?.value == undefined) {
        params = {};
      }
      navigation.navigate(screen, params);
    }
  };

  const bannerData = async () => {
    try {
      const res = await get(endpoints.banner.getAllBanners, {}, false);
      const data =
        res?.data?.map(item => ({
          id: item?.id,
          buttonLink: item?.redirectLink,
          image: item?.imagePath,
          buttonTitle: item?.buttonTitle,
        })) || [];
      if (res?.success && data?.length > 0) {
        setBanners(data);
        InteractionManager.runAfterInteractions(() => {
          if (navigation.isFocused()) {
            setTimeout(() => {
              setIsModalOpen(true);
            }, 100);
          }
        });
      }
    } catch (e) {
      Toast.error(getMessage(e));
    }
  };

  useEffect(() => {
    bannerData();
    dispatch(setShowSplash(false));
  }, []);
  const handleLinkClick = async (bannerId, link) => {
    try {
      await Linking.openURL(link);
      const res = await post(endpoints.banner.clickBanner(bannerId), false);
      if (res?.success) {
        const updatedData = banners?.filter(banner => banner.id !== bannerId);
        setBanners(updatedData);

        if (updatedData.length === 0) {
          setIsModalOpen(false);
        }
      }
    } catch (e) {
      Toast.error(getMessage(e));
    }
  };

  moment(policyData?.premiumDueDate).format('YYYY-MM-DD') !==
    moment(policyData?.maturityDate).format('YYYY-MM-DD');
  return {
    states: {
      loading,
      policyData,
      selectedPolicyObject,
      detailsArray:
        selectedPolicyObject?.company === 'Takaful'
          ? policyData?.modalPremium == 0 ||
            moment(policyData?.premiumDueDate).format('YYYY-MM-DD') ==
              moment(policyData?.maturityDate).format('YYYY-MM-DD')
            ? detailsArray?.filter(item => item?.id !== 5 && item?.id !== 6)
            : detailsArray?.filter(item => item?.id !== 5)
          : policyData?.modalPremium == 0 ||
            moment(policyData?.premiumDueDate).format('YYYY-MM-DD') ==
              moment(policyData?.maturityDate).format('YYYY-MM-DD')
          ? detailsArray?.filter(item => item?.id !== 6)
          : detailsArray,
      name:
        typeof policyData?.policyInsureName === 'string'
          ? policyData?.policyInsureName?.trim()
          : null,
      dashboardData,
      vitalityBenefits,
      vitalityCardData,
      frontAnimatedStyle,
      backAnimatedStyle,
      isCardFlipped,
      showVitalityCard,
      cardHeight,
      vitalityMember,
      isModalOpen,
      banners,
    },
    functions: {
      onPressMenuItem,
      flipCard,
      onLayoutCard,
      closeModal,
      handleLinkClick,
    },
  };
};
export default useHomeViewModel;
