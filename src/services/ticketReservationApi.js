import api from './api';
import { toast } from 'react-toastify';

export async function getReservationTicketsModality() {
  try {
    const { data } = await api.get('/reservation/tickets');
    return data;
  } catch (error) {
    toast('Não foi possível carregar as modalidades dos tickets.');
  }
}

export async function getReservationHostingModality() {
  try {
    const { data } = await api.get('/reservation/hostings');
    return data;
  } catch (error) {
    toast('Não foi possível carregar as modalidades dos hotéis.');
  }
}

export async function getPaidReservation(token) {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    let { data } = await api.get('/reservation', config);
    return data;
  } catch (error) {
    toast('Não foi possível obter a reserva paga');
  }
}

export async function save(body, token) {
  const response = await api.post('/reservation', body, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
}
