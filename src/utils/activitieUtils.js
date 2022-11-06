import { fetchActivitieSubscriptionStatus } from '../services/activities';

export async function getActivitiesSubscriptionStatus(trails, token) {
  let newTrails = [];
  for (let i = 0; i < trails.length; i++) {
    const newActivities = [];
    for (let j = 0; j < trails[i].activities.length; j++) {
      const activitie = trails[i].activities[j];
      const { isSubscribed } = await fetchActivitieSubscriptionStatus(activitie.id, token);
      newActivities.push({ ...activitie, isSubscribed });
    }
    const newTrail = { ...trails[i], activities: newActivities };
    newTrails.push(newTrail);
  }

  return newTrails;
}
