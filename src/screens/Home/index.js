import React from 'react';
import HomeView from '../../views/HomeView';
import useHomeViewModel from '../../viewmodels/useHomeViewModel';

const Home = () => {
  const {states, functions} = useHomeViewModel();
  const {
    detailsArray,
    dashboardData,
    name,
    loading,
    policyData,
    selectedPolicyObject,
    vitalityBenefits,
    vitalityCardData,
    frontAnimatedStyle,
    backAnimatedStyle,
    isCardFlipped,
    showVitalityCard,
    cardHeight,
    vitalityMember,
    banners,
    isModalOpen,
  } = states;
  const {onPressMenuItem, flipCard, onLayoutCard, handleLinkClick, closeModal} =
    functions;
  return (
    <HomeView
      onPressMenuItem={onPressMenuItem}
      handleLinkClick={handleLinkClick}
      closeModal={closeModal}
      dashboardData={dashboardData}
      detailsArray={detailsArray}
      loading={loading}
      policyData={policyData}
      name={name}
      vitalityBenefits={vitalityBenefits}
      selectedPolicyObject={selectedPolicyObject}
      vitalityCardData={vitalityCardData}
      frontAnimatedStyle={frontAnimatedStyle}
      backAnimatedStyle={backAnimatedStyle}
      isCardFlipped={isCardFlipped}
      showVitalityCard={showVitalityCard}
      cardHeight={cardHeight}
      vitalityMember={vitalityMember}
      banners={banners}
      isModalOpen={isModalOpen}
      onLayoutCard={onLayoutCard}
      flipCard={flipCard}
    />
  );
};
export default Home;
