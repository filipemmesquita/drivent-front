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
