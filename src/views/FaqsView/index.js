import React from 'react';
import {FlatList, View} from 'react-native';
import styles from './styles';
import {InterBold, InterMedium, InterRegular} from '../../components';
import {SingleQuestionView} from './components';
import Loader from '../../components/Loader';

const FaqsView = ({data, onPressQuestion, selectedIndex, loading}) => {
  const renderItem = ({item, index}) => (
    <SingleQuestionView
      key={index}
      answer={item?.statement}
      question={item?.title}
      index={index}
      selectedIndex={selectedIndex}
      onPressQuestion={onPressQuestion}
    />
  );

  const ListHeaderComponent = () => loading && <Loader />;
  return (
    <View style={styles.container}>
      <InterMedium
        style={styles.heading}
        name={
          'We’re here to help you with \nanything and everything on \nIGI Life Insurance'
        }
      />
      <InterRegular
        style={styles.subHeading}
        name={
          'We expect at a day’s start is you, better and \nhappier than yesterday. We have got you covered \nshare your concern or check our frequently asked \nquestions listed below.'
        }
      />
      <InterBold style={styles.faq} name="FAQ" />
      <FlatList
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.padding}
        renderItem={renderItem}
        key="FAQS"
        data={data}
        ListHeaderComponent={ListHeaderComponent}
      />
    </View>
  );
};

export default FaqsView;
