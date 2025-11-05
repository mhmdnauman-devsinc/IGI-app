import React from 'react';
import {ScrollView, View} from 'react-native';
import styles from './styles';
import {InterRegular, InterSemiBold} from '../../components';

const ContactDetailsView = () => {
  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainerStyle}>
        <InterSemiBold style={styles.heading} name={'Contact Information'} />
        <View style={styles.curvedView}>
          <InterSemiBold style={styles.leftText} name={'Address:'} />
          <InterRegular
            style={styles.rightText}
            name={
              'IGI Life Insurance Limited,Mezzanine Floor, Kassam Court, Suit No. 101-103, BC-9, Block 5, Clifton, Karachi-75600.'
            }
          />

          <InterSemiBold
            style={[styles.leftText, styles.marginTop]}
            name={'Call:'}
          />
          <InterRegular
            style={styles.rightText}
            name={'(+92) 021-111-111-711'}
          />
          <InterSemiBold
            style={[styles.leftText, styles.marginTop]}
            name={'Whatsapp:'}
          />
          <InterRegular
            style={styles.rightText}
            name={
              '+92305-1778390 (For messages only – Number available during business hours)'
            }
          />
          <InterSemiBold
            style={[styles.leftText, styles.marginTop]}
            name={'Email:'}
          />
          <InterRegular
            style={styles.rightText}
            name={'services.life@igi.com.pk (For Individual Life Customers)'}
          />
          <InterSemiBold
            style={[styles.leftText, styles.marginTop]}
            name={'Address:'}
          />
          <InterRegular
            style={styles.rightText}
            name={
              '7th Floor, The Forum, Suit No. 701-713, G-20, Khayaban-e-Jami, Block 9, Clifton, Karachi 75600. Pakistan,'
            }
          />
          <InterSemiBold
            style={[styles.leftText, styles.marginTop]}
            name={'Call:'}
          />
          <InterRegular style={styles.rightText} name={'(+92) 21-35360040'} />
          <InterSemiBold
            style={[styles.leftText, styles.marginTop]}
            name={'Fax:'}
          />
          <InterRegular style={styles.rightText} name={'(+92) 21 35290042'} />

          <InterSemiBold
            style={[styles.leftText, styles.marginTop]}
            name={'Email:'}
          />
          <InterRegular
            style={styles.rightText}
            name={'service-pakistan@igi.com.pk (Email for Corporate Customers)'}
          />

          <InterSemiBold
            style={[styles.leftText, styles.marginTop]}
            name={'Website:'}
          />
          <InterRegular style={styles.leftText} name={'www.igilife.com.pk'} />

          {/* <InterRegular style={styles.leftText} name={'+www.igilife.com.pk'} />

          <InterSemiBold
            style={[styles.leftText, styles.marginTop]}
            name={'Claims'}
          />
          <InterRegular style={styles.rightText} name={'021-111-111-711'} />

          <InterSemiBold
            style={[styles.leftText, styles.marginTop]}
            name={'Operations & Customer Services – Amber Inayat Alis \nTel:'}
          />
          <InterRegular style={styles.leftText} name={'+92-21-35369626'} />
        </View>

        <InterSemiBold
          style={[styles.heading, styles.marginTop]}
          name={'Claim Assistance'}
        />
        <View style={styles.curvedView}>
          <InterSemiBold
            style={styles.leftText}
            name={'For Claim Assistance'}
          />
          <InterRegular
            style={styles.rightText}
            name={'Contact: Mr. Muhammad Salman'}
          />
          <InterRegular style={styles.rightText} name={'Phone: 021-35369640'} />

          <InterSemiBold
            style={[styles.leftText, styles.marginTop]}
            name={'In-Patient Claim Issues'}
          />
          <InterRegular
            style={styles.rightText}
            name={'Contact: Ms. Danish Ahmed (Deputy Manager)'}
          />
          <InterRegular style={styles.rightText} name={'Phone: 021-35369608'} />
          <InterSemiBold
            style={[styles.leftText, styles.marginTop]}
            name={'Out-Patient Claim Issues'}
          />
          <InterRegular
            style={styles.rightText}
            name={'Contact: Ms. Afsheen Minhal (Deputy Manager)'}
          />
          <InterRegular style={styles.rightText} name={'Phone: 021-35369636'} />

          <InterSemiBold
            style={[styles.leftText, styles.marginTop]}
            name={'Individual Life Claim Issues'}
          />

          <InterRegular
            style={styles.rightText}
            name={'Contact: Mr. Ghulam Mustafa (Deputy Manager)'}
          />
          <InterRegular style={styles.rightText} name={'Phone: 021-35369642'} />
          <InterSemiBold
            style={[styles.leftText, styles.marginTop]}
            name={'Individual Banca Claim Issues'}
          />
          <InterRegular
            style={styles.rightText}
            name={'Contact: Mr. Ashfaq Ahmed (Assistant Manager)'}
          />
          <InterRegular style={styles.rightText} name={'Phone: 021-35369642'} />
          <InterSemiBold
            style={[styles.leftText, styles.marginTop]}
            name={'Faisal Bank Medical Claim Issues'}
          />
          <InterRegular
            style={styles.rightText}
            name={'Contact: Mr. Farooq Shaikh (Assistant Manager)'}
          />
          <InterRegular
            style={styles.rightText}
            name={'Phone: Ext.: 703, Direct Cell #: 0308-8173118'}
          />
        </View>
        <InterSemiBold
          style={[styles.heading, styles.marginTop]}
          name={'24/7 Medical Hotlines'}
        />
        <View style={styles.curvedView}>
          <InterSemiBold style={styles.leftText} name={'Islamabad'} />
          <InterRegular
            style={styles.rightText}
            name={'Mobile: 0302-5440150'}
          />
          <InterSemiBold
            style={[styles.leftText, styles.marginTop]}
            name={'Karachi'}
          />
          <InterRegular
            style={styles.rightText}
            name={'Mobile: 0300-9284674Mobile: 0300-8266930'}
          />
          <InterSemiBold
            style={[styles.leftText, styles.marginTop]}
            name={'Lahore'}
          />
          <InterRegular
            style={styles.rightText}
            name={'Mobile: 0300-4748570'}
          />
          <InterSemiBold
            style={[styles.leftText, styles.marginTop]}
            name={'Emails'}
          />
          <InterRegular
            style={styles.rightText}
            name={'Policy Maintenance & Administration'}
          />
          <InterRegular
            style={styles.rightText}
            name={'servicedesk.pakistan@igi.com.pk'}
          />
          <InterRegular
            style={[styles.rightText, styles.marginTop]}
            name={'Claims submission related queries & follow-up'}
          />
          <InterRegular
            style={styles.rightText}
            name={'claims.pakistan@IGI.com.pk'}
          />
          <InterRegular
            style={[styles.rightText, styles.marginTop]}
            name={'Pre-approval & Network related queries'}
          />
          <InterRegular
            style={styles.rightText}
            name={'approvalsubmission.pakistan@igi.com.pk'}
          />
          <InterRegular
            style={styles.rightText}
            name={'Mobile: 0300-4748570'}
          />
          <InterSemiBold
            style={[styles.leftText, styles.marginTop]}
            name={'Website'}
          />
          <InterRegular style={styles.rightText} name={'www.igilife.com.pk'} /> */}
        </View>
      </ScrollView>
    </View>
  );
};
export default ContactDetailsView;
