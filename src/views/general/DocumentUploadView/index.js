import React from 'react';
import {View, ScrollView, TouchableOpacity, Image} from 'react-native';
import {InterRegular, InterSemiBold, Button, InputField} from '../../../components';
import AutoInsuranceHeader from '../../../components/AutoInsuranceHeader';
import DynamicFormField from '../../../components/DynamicFormField';
import {icons} from '../../../assets';
import styles from './styles';

const DocumentUploadView = ({
  documents,
  formData,
  formErrors,
  documentFields,
  engineFields,
  isFormComplete,
  handleDocumentUpload,
  handleInputChange,
  handleProceed,
}) => {
  // Get photo fields from API (documents that are not regular documents)
  const photoFields = documentFields?.filter(field => 
    !field.FieldName.includes('cnic') && 
    !field.FieldName.includes('license') && 
    !field.FieldName.includes('registration')
  ) || [];

  const handlePhotoCapture = (fieldName) => {
    handleDocumentUpload(fieldName);
  };


  return (
    <View style={styles.container}>
      <AutoInsuranceHeader showInfo />
      
      <ScrollView style={styles.content}>
        <InterSemiBold name="Required Documents" style={styles.sectionTitle} />
        
        {documentFields?.filter(field => !field.FieldName.includes('car')).map((field) => (
          <TouchableOpacity
            key={field.FieldName}
            style={[
              styles.documentCard,
              documents[field.FieldName] && styles.uploadedCard
            ]}
            onPress={() => handleDocumentUpload(field.FieldName)}>
            
            <View style={styles.documentContent}>
              <View style={[
                styles.documentIcon,
                documents[field.FieldName] && styles.uploadedIcon
              ]}>
                <Image 
                  source={documents[field.FieldName] 
                    ? icons.check
                    : icons.document
                  } 
                  style={styles.iconImage} 
                />
              </View>
              
              <View style={styles.documentText}>
                <InterSemiBold name={field.FieldLabel} style={styles.documentTitle} />
                <InterRegular 
                  name={documents[field.FieldName] ? 'Uploaded' : 'Tap to upload'} 
                  style={[
                    styles.documentSubtitle,
                    documents[field.FieldName] && styles.uploadedText
                  ]} 
                />
              </View>
              
              <Image 
                source={icons.upload} 
                style={styles.uploadIcon} 
              />
            </View>
          </TouchableOpacity>
        ))}
        
        {photoFields.length > 0 && (
          <>
            <InterSemiBold name="Vehicle Photos" style={styles.sectionTitle} />
            
            <View style={styles.photoGrid}>
              {photoFields.map((field) => (
                <TouchableOpacity
                  key={field.FieldName}
                  style={[
                    styles.photoCard,
                    documents[field.FieldName] && styles.capturedCard
                  ]}
                  onPress={() => handlePhotoCapture(field.FieldName)}>
                  
                  <View style={styles.photoContent}>
                    <Image 
                      source={documents[field.FieldName]
                        ? icons.check
                        : icons.camera
                      } 
                      style={styles.cameraIcon} 
                    />
                    <InterRegular 
                      name={field.FieldLabel} 
                      style={styles.photoTitle} 
                    />
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}
        
        <InterSemiBold name="Vehicle Numbers" style={styles.sectionTitle} />
        
        {engineFields?.map((field) => (
          <DynamicFormField
            key={field.FieldName}
            field={field}
            formData={formData}
            formErrors={formErrors}
            onValueChange={handleInputChange}
          />
        ))}
      </ScrollView>
      
      <View style={styles.buttonContainer}>
        <Button
          name="Proceed to Survey & Submission"
          onPress={handleProceed}
          disabled={!isFormComplete}
        />
      </View>
    </View>
  );
};

export default DocumentUploadView;