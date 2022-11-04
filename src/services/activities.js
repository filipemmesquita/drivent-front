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
