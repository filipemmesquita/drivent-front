import api from './api';
import { toast } from 'react-toastify';
import { addChoicePropertyInHotelRooms } from '../utils/hotelUtils';

export async function getListOfHotels(token) {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    let { data } = await api.get('/hotels', config);

    return data;
  } catch (error) {
    toast('Não foi possível carregar a lista de hotéis.');
  }
}

export async function getHotelRooms(hotelId, token) {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    let { data } = await api.get(`/hotels/${hotelId}/rooms`, config);
    data = await addChoicePropertyInHotelRooms(data);

    return data;
  } catch (error) {
    toast('Não foi possível carregar os quartos dos hotéis.');
  }
}

export async function reservateHotelAcommodation(acommodationId, token) {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    await api.post(`/hotels/reservations/rooms/${acommodationId}`, null, config);
    toast('Reserva efetuada com sucesso.');
  } catch (error) {
    toast('Não foi possível efetuar a reserva.');
  }
}

export async function getReservationInfos(token) {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    const { data } = await api.get('/hotels/reservations', config);
    return data;
  } catch (error) {
    toast('Não foi possível carregar as informações da reserva.');
  }
}
