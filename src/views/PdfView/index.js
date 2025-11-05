import React from 'react';
import {StyleSheet, View, Platform} from 'react-native';
import Pdf from 'react-native-pdf';
import {COLORS, vh, vw} from '../../utils';

import EmiratesPdf from '../../assets/pdfs/emirates.pdf';
import ZiaraPdf from '../../assets/pdfs/ziara.pdf';
import TrifitPdf from '../../assets/pdfs/trifit.pdf';

const PdfView = ({data, type}) => {
  const base64 = `data:application/pdf;base64,${data}`;

  const getPdfSource = () => {
    if (data) {
      return {uri: base64, cache: true};
    }

    if (Platform.OS === 'ios') {
      switch (type) {
        case 'emirates': return EmiratesPdf;
        case 'ziara': return ZiaraPdf;
        case 'trifit': return TrifitPdf;
        default:
          return {
            uri: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
            cache: true,
          };
      }
    } else {
      switch (type) {
        case 'emirates': return {uri: 'bundle-assets://pdfs/emirates.pdf'};
        case 'ziara': return {uri: 'bundle-assets://pdfs/ziara.pdf'};
        case 'trifit': return {uri: 'bundle-assets://pdfs/trifit.pdf'};
        default:
          return {
            uri: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
            cache: true,
          };
      }
    }
  };

  return (
    <View style={styles.container}>
      <Pdf
        source={getPdfSource()}
        style={styles.subContainer}
        trustAllCerts={false}
        onError={error => {
          console.log('PDF Load Error:', error);
        }}
      />
    </View>
  );
};

export default PdfView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 4,
    paddingVertical: vh,
  },
  subContainer: {
    flex: 1,
  },

});
