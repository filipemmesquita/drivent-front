import api from './api';
import { toast } from 'react-toastify';

export async function getListOfHotels(token) {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    const { data } = await api.get('/hotels', config);
    return data;
  } catch (error) {
    toast('Não foi possível carregar a lista de hotéis.');
  }
}
