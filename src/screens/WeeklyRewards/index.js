import React from 'react';
import WeeklyRewardsView from '../../views/WeeklyRewardsView';
import useWeeklyRewardsViewModel from '../../viewmodels/useWeeklyRewardsViewModel';

const WeeklyRewards = () => {
  const {states} = useWeeklyRewardsViewModel();
  const {rewards} = states;
  return <WeeklyRewardsView rewards={rewards} />;
};

export default WeeklyRewards;
