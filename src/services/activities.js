import api from './api';
import { toast } from 'react-toastify';

export async function getActivities({ token, chosenDay }) {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    const { data } = await api.get(`/activities/?date=${chosenDay}`, config);
    return data;
  } catch (error) {
    console.log(error);
    toast('Não foi possível carregar a lista de atividades.');
  }
}

export async function getActivitiesDays(token) {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    const { data } = await api.get('/activities/days', config);
    return data;
  } catch (error) {
    console.log(error);
    toast('Não foi possível carregar a lista de atividades.');
  }
}

export async function subscribeInActivity(activityId, token) {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    await api.post(`/activities/${activityId}`, null, config);
    toast('Inscrição realizada com sucesso.');
  } catch (error) {
    console.log(error);
    toast('Você já está inscrito em uma atividade neste horário.');
  }
}

export async function fetchActivitieSubscriptionStatus(activityId, token) {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    const { data } = await api.get(`/activities/${activityId}`, config);
    return data;
  } catch (error) {
    toast('Error ao carregar o status da inscrição dessa atividade.');
  }
}
