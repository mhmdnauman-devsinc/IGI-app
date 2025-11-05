import React from 'react';
import {FlatList, View} from 'react-native';
import styles from './styles';
import {InterMedium, NoDataView} from '../../components';
import {SingleProduct} from './components';
import {COLORS, formatCurrency} from '../../utils';
import Loader from '../../components/Loader';
import moment from 'moment';
import FullScreenLoader from '../../components/FullScreenLoader';

const ProductDetailsView = ({
  data,
  loading,
  openPdf,
  openLoading,
  selectedPolicyObject,
}) => {
  const ListFooterComponent = () => loading && <Loader />;
  return (
    <View style={styles.container}>
      <InterMedium style={styles.productDetails} name="Product Details" />
      <FlatList
        key={'productDetails'}
        ListEmptyComponent={!loading && NoDataView}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={ListFooterComponent}
        renderItem={({item, index}) => (
          <SingleProduct
            openPdf={openPdf}
            ridersPremiumAmount={formatCurrency(item?.ridersPremiumAmount)}
            basicPremiumAmount={formatCurrency(item?.basicPremiumAmount)}
            totalPremiumAmount={formatCurrency(item?.totalPremiumAmount)}
            policyNumber={item?.policyNumber}
            electiveMaturityDate={
              item?.electiveMaturityDate &&
              moment(item?.electiveMaturityDate, 'YYYY-MM-DD').format(
                'DD-MM-YYYY',
              )
            }
            nextDueDate={
              item?.nextDueDate &&
              moment(item?.nextDueDate, 'YYYY-MM-DD').format('DD-MM-YYYY')
            }
            modeOfPayment={item?.billingModeOfPremium}
            partialSurrender={item?.partialSurrender ? 'Yes' : 'No'}
            maturityDate={
              item?.maturityDate &&
              moment(item?.maturityDate, 'YYYY-MM-DD').format('DD-MM-YYYY')
            }
            company={selectedPolicyObject?.company}
            productName={item?.productName}
            cashValue={formatCurrency(item?.cashValue)}
            index={index}
            loan={item?.loan ? 'Yes' : 'No'}
            premiumPayingTerm={item?.premiumPayingTerm}
            backgroundColor={COLORS.lightCream + '77'}
            key={index}
            quarterStatement={item?.quarterStatement}
            duplicatePolicyDocuments={item?.duplicatePolicyDocuments}
          />
        )}
        data={data}
      />
      <FullScreenLoader loading={openLoading} />
    </View>
  );
};
export default ProductDetailsView;
