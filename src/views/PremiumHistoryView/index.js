import React from 'react';
import {ScrollView, View} from 'react-native';
import styles from './styles';
import {InterBold, InterRegular, NoDataView} from '../../components';
import {SingleBoxView, TableView} from './components';
import {vh} from '../../utils';
import Loader from '../../components/Loader';
import SelectionModal from './components/SelectionModal';

const PremiumHistoryView = ({
  boxes,
  pagination,
  data,
  loading,
  details,
  perPageOptions,
  onPressIncDec,
  showDropDownModal,
  dropDownFor,
  page,
  onSelectType,
  perPage,
  onSelectValue,
  selectedPolicyObject,
}) => {
  const renderItem = ({item, index}) => (
    <SingleBoxView
      key={index}
      text={item?.text}
      label={item?.label}
      value={item?.value}
      borderColor={item?.borderColor}
      backgroundColor={item?.backgroundColor}
    />
  );

  return (
    <View style={styles.container}>
      {loading && <Loader />}
      {!data?.length > 0 && !details && !loading && <NoDataView />}
      <ScrollView
        contentContainerStyle={styles.paddingBottom}
        showsVerticalScrollIndicator={false}
        style={styles.flexView}>
        {details && (
          <View style={[styles.row, {marginTop: vh * 2}]}>
            {boxes?.map((box, index) => renderItem({item: box, index}))}
          </View>
        )}
        {!loading && (
          <View style={styles.borderedView}>
            <InterBold style={styles.disclaimerHeading} name={'Disclaimer'} />
            <InterRegular
              style={styles.disclaimerText}
              name={`${
                selectedPolicyObject?.company === 'Takaful'
                  ? 'Contribution'
                  : 'Premium'
              } History is showing data for the last three years`}
            />
          </View>
        )}
        {data?.length > 0 && (
          <>
            <InterBold style={styles.heading} name={'Payment History'} />
            <TableView
              page={page}
              onPressIncDec={onPressIncDec}
              data={data}
              selectedPolicyObject={selectedPolicyObject}
              perPage={perPage}
              onSelectType={type => onSelectType(type)}
              perPageOptions={perPageOptions}
              totalPages={pagination?.totalPages}
              currentPage={pagination?.currentpage}
            />
          </>
        )}
        <SelectionModal
          array={
            dropDownFor == 'Page'
              ? Array.from(
                  {length: pagination?.totalPages},
                  (_, index) => index + 1,
                )
              : perPageOptions
          }
          onSelectValue={value => onSelectValue(value)}
          visible={showDropDownModal}
          title={dropDownFor}
        />
      </ScrollView>
    </View>
  );
};
export default PremiumHistoryView;
