import {useState, useMemo, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {setToken, setUser} from '../../redux/authSlice';
import {setNotification} from '../../redux/generalSlice';
import {post, generalPost} from '../../api/fetchHelpers';
import {endpoints, generalAuthEndpoints} from '../../api/config';
import {getToken} from '../../utils/firebease';
import {Toast, getMessage} from '../../api/APIHelpers';

const useGeneralProfileViewModel = () => {
  const [loading, setLoading] = useState(false);
  const [notificationEnabled, setNotificationEnabled] = useState(true);
  const dispatch = useDispatch();
  const {user, token} = useSelector(state => state.auth);

  console.log('Profile ViewModel - User from Redux:', user);
  console.log('Profile ViewModel - Token from Redux:', token);

  const userData = useMemo(() => {
    if (!user) return null;

    const getInitials = name => {
      if (!name) return 'N/A';
      return name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase();
    };

    return {
      fullName: user.FullName || user.fullName,
      initials: getInitials(user.FullName || user.fullName),
      email: user.Email || user.email,
      phoneNumber: user.phoneNumber || user.phone,
      cnicNumber: user.CNIC || user.cnic,
      address: user.address,
      phoneNumber: user.Phone || user.phone,
      policyStatus:
        user.activePolicies > 0 ? 'Active Policy' : 'No Active Policy',
    };
  }, [user]);

  const policyCounts = useMemo(
    () => ({
      activePolicies: user?.activePolicies || 0,
      documents: user?.documents || 0,
      motorInsurance: user?.motorInsurance || 0,
      travelInsurance: user?.travelInsurance || 0,
    }),
    [user],
  );

  const fetchProfile = async () => {
    if (!token) {
      console.log('No token available for profile fetch');
      return;
    }

    try {
      setLoading(true);
      const response = await generalPost(
        generalAuthEndpoints.getUserProfile,
        {},
        false,
      );
      console.log('Profile fetch response:', response);

      if (response?.data) {
        dispatch(setUser(response.data));
        console.log('Profile updated in Redux:', response.data);
      }
    } catch (error) {
      console.error('Profile fetch error:', error);
      Toast.error(getMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    try {
      post(endpoints.auth.logout, getToken(), false);
      setTimeout(() => {
        dispatch(setUser(null));
        dispatch(setNotification(0));
        dispatch(setToken(null));
      }, 500);
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user && token) {
      console.log('User data missing but token exists, fetching profile...');
      fetchProfile();
    }
  }, [user, token]);

  return {
    states: {
      loading,
      notificationEnabled,
      userData,
      policyCounts,
    },
    actions: {
      setNotificationEnabled,
      handleLogout,
      fetchProfile,
    },
  };
};

export default useGeneralProfileViewModel;
