import { useEffect, useState, useContext } from 'react';
import { getListOfHotels } from '../../../services/hotelAPI';
import { Container, HotelContainer, RoomsContainer } from './Styles';
import { HiOutlineUser, HiUser } from 'react-icons/hi';
import { renderHotels, renderHotelRooms } from './HotelFunctions';

export default function Hotel() {
  const [hotels, setHotels] = useState([]);
  const [isHotelSelected, setIsHotelSelected] = useState(false);
  const [hotelRooms, setHotelRooms] = useState([]);
  const { token } = JSON.parse(localStorage.getItem('userData'));

  useEffect(() => {
    async function fetchData() {
      const response = await getListOfHotels(token);
      const choices = response.map((hotel) => ({ ...hotel, choice: false }));
      setHotels(choices);
    }
    fetchData();
  }, []);

  return (
    <>
      <Container>
        <h1>Escolha de hotel e quarto</h1>
        <span className="choice">Primeiro, escolha seu hotel</span>
        <HotelContainer>
          {hotels && hotels.length > 0
            ? renderHotels(hotels, setHotels, setIsHotelSelected, setHotelRooms, token)
            : 'Carregando...'}
        </HotelContainer>
        <RoomsContainer isHotelSelected={isHotelSelected}>
          <span className="title">Ótima pedida! Agora escolha seu quarto:</span>
          <div className="legend">
            <div className="availableLegend">
              <HiOutlineUser className="icon available" />
              Disponível
            </div>
            <div className="ocuppedLegend">
              <HiUser className="icon ocupped" />
              Indisponível
            </div>
            <div className="allRoomOcuppedLegend">
              <HiUser className="icon allOcuppedIcon" />
              Totalmente ocupado
            </div>
          </div>
          <div className="roomsSection">{renderHotelRooms(hotelRooms, setHotelRooms)}</div>
        </RoomsContainer>
      </Container>
    </>
  );
}
