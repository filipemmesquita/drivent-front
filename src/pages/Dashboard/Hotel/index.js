import { useEffect, useState, useContext } from 'react';
import { getListOfHotels } from '../../../services/hotelAPI';
import { Container, HotelContainer } from './Styles';
import { renderHotels } from './HotelFunctions';

export default function Hotel() {
  const [hotels, setHotels] = useState([]);
  const { token } = JSON.parse(localStorage.getItem('userData'));

  useEffect(() => {
    async function fetchData() {
      const response = await getListOfHotels(token);
      const choices = response.map((hotel) => ({ ...hotel, choice: false }));
      setHotels(choices);
    }
    fetchData();
  }, []);

  console.log(hotels);

  return (
    <>
      <Container>
        <h1>Escolha de hotel e quarto</h1>
        <span className="choice">Primeiro, escolha seu hotel</span>
        <HotelContainer>
          {hotels && hotels.length > 0 ? renderHotels(hotels, setHotels) : 'Carregando...'}
        </HotelContainer>
      </Container>
    </>
  );
}
