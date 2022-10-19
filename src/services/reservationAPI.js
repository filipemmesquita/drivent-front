import api from './api';

export async function getReservationTicketsModality() {
  try {
    const { data } = await api.get('/reservation/tickets');
    return data;
  } catch (error) {
    alert('Não foi possível carregar as modalidades dos tickets.' );
  }
}
