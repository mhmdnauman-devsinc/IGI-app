import {Dimensions} from 'react-native';
import {getMessage} from '../api/APIHelpers';
import moment from 'moment';

export const COLORS = {
  white: '#ffffff',
  backgroundColor: '#F9FAFC',
  black: '#292935',
  faqArrowColor: '#C4C8CF',
  loginBlack: '#222222',
  opacityBlack: '#292931',
  gray: '#A7A7A7',
  dashedBorderTextColor: '#4F4F4F',
  homeHeaderBox: '#99A2D0',
  dashedBackgroundColor: 'rgba(106, 138, 227, 0.07);',
  darkGray: 'rgba(109, 114, 128, 0.50);',
  lightBlue: '#008FD5',
  buttonColor: '#008FD5',
  inputBorder: '#DFDFE1',
  red: '#F31657',
  btn2Color: '#EE2560',
  boxColor: '#222222E5',
  boxColor3: 'rgba(255, 255, 255, 0.80)',
  tabLabelColor: '#4C5362',
  boxTextColor: '#070707',
  notificatonTime: '#A5ACB8',
  pureBlack: '#000000',
  placeholderColor: '#7A848C',
  headingColor: '#444550',
  seaBlue: '#1E3CD6',
  generalLightBlue: '#E5F4FB',
  settingsIconColor: '#3F39FF',
  grayish: '#585858',
  borderColorLight: '#F3F4F6',
  boxColorLight: '#F5F6F8',
  disabledIconColor: '#A1A1A1',
  lineColor: '#D8D8D8',
  roundedCircle: '#E7F3FF',
  lightCream: '#E2E2E2',
  settingTextColor: '#ABABAB',
  disabled: '#B4BCC1',
  peach: '#FF662A',
  trueColor: '#81b0ff',
  backIconBorderColor: '#E9E9E9',
  green: '#19A519',
  dashedBorderColor: 'rgba(94, 128, 222, 0.50)',
  vitalityPrimary: '#004984',
  vitalitySecondary: '#EE2560',
  lightGray: '#F3F4F6',
  generalLightGray: '#F6F8FA',
  lightGrayBlue: '#0166A51A',
  activeColor: '#73B258',
  triFitButton: '#F1B901',
  mobileWallet: '#FF4E4E',
  mobileWallet2: '#33B594',
  mobileWallet3: '#FFA23D',
  mobileWallet4: '#4945AF',
  pieChart2: '#E9EDF0',
  successLight: '#E4EEED',
  successDark: '#6CC56F',
  redeemed: '#F5F5F5',
  active: '#E2EAFC',
  activeDark: '#4A90E2',
  subtitle: '#616161',
  subtitleHeading: '#003366',
  termsLink: '#103293',
  goldBadge: '#FFA800',
  bronze: '#BA8E4F',
  gold: '#D49800',
  note: '#ECF6FF',
  noteBorder: '#BDDCFF',
  bannerButton: '#443087',
  pinkButton: '#D84983',
  pink: '#ED2061',
  lightSeaGreen: '#00A79D1A',
  lightPurpleBlue: '#0D4A8A1A',
  lightPurple: '#0D4A8A15',
  lightGreen: '#00A79D15',
  lightPink: '#D8498315',
  lightBluePurple: '#0D4A8A15',
};

const vh = Dimensions.get('screen').height / 100;
const vw = Dimensions.get('screen').width / 100;

export const validateEmptyObject = obj => {
  try {
    if (obj) {
      let keyName = undefined;
      for (let key in obj) {
        if (obj[key]?.hasOwnProperty('value')) {
          if (
            obj[key]['value'] == null ||
            obj[key]['value'] == '' ||
            (typeof obj[key]['value'] === 'string' &&
              obj[key]['value'].trim() === '') ||
            obj[key]['value'] == undefined
          ) {
            keyName = obj[key]['label'];
            break;
          }
          obj[key] = obj[key]['value'];
        } else {
          if (
            obj[key] == null ||
            obj[key] == '' ||
            obj[key] == undefined ||
            (typeof obj[key] == 'string' && obj[key]?.trim() == '')
          ) {
            keyName = key;
            break;
          }
        }
      }
      if (keyName) {
        throw new Error(`Please Enter ${keyName} `);
      }
    }
    return obj;
  } catch (e) {
    throw new Error(getMessage(e));
  }
};

export const validateEmail = email => {
  return String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
    );
};

export const formatLabel = key => {
  return key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
};

export const formatCurrency = amount => {
  if (amount !== '' && amount !== undefined && amount !== null) {
    amount = parseFloat(amount);
    return amount?.toLocaleString('en-US', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
  }
  return 'PKR 0';
};

export const getYear = dateStr => {
  if (!dateStr) return null;
  let year = null;
  if (/^\d{8}$/.test(dateStr)) {
    const m = moment(dateStr, 'YYYYMMDD', true);
    if (m.isValid()) year = m.year();
  } else if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    const m = moment(dateStr, 'YYYY-MM-DD', true);
    if (m.isValid()) year = m.year();
  }
  return year;
};

export {vh, vw};
