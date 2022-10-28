import { useEffect, useState } from 'react';
import { getListOfHotels, reservateHotelAcommodation, getReservationInfos } from '../../../services/hotelAPI';
import { getPaidReservation } from '../../../services/ticketReservationApi';
import { Container, HotelContainer, RoomsContainer, ReservateButton, Content } from './Styles';
import { HiOutlineUser, HiUser } from 'react-icons/hi';
import { renderHotels, renderHotelRooms, renderReservationInfos } from './HotelFunctions';
import { toast } from 'react-toastify';

export default function Hotel() {
  const [hotels, setHotels] = useState([]);
  const [isHotelSelected, setIsHotelSelected] = useState(false);
  const [hotelRooms, setHotelRooms] = useState([]);
  const [reservedAcommodation, setReservedAcommodation] = useState(null);
  const [reservationInfos, setReservationInfos] = useState({});
  const [hotelChoice, setHotelChoice] = useState({});
  const { token } = JSON.parse(localStorage.getItem('userData'));

  console.log(isHotelSelected);

  useEffect(() => {
    async function fetchData() {
      const response = await getReservationInfos(token);
      setReservationInfos(response);
    }
    fetchData();
  }, []);

  useEffect(() => {
    async function fetchData() {
      const response = await getListOfHotels(token);
      const choices = response.map((hotel) => ({ ...hotel, choice: false }));
      setHotels(choices);
    }
    fetchData();
  }, []);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await getPaidReservation(token);
        setHotelChoice(response);
      } catch (err) {
        toast('Não foi possível obter a reserva paga');
      }
    }
    fetchData();
  }, []);

  async function reservateAcommodation() {
    await reservateHotelAcommodation(reservedAcommodation, token);
    const response = await getReservationInfos(token);
    setReservationInfos(response);
  }

  function changeroom() {
    setReservationInfos({});
    setIsHotelSelected(false);
    async function fetchData() {
      const response = await getListOfHotels(token);
      const choices = response.map((hotel) => ({ ...hotel, choice: false }));
      setHotels(choices);
    }
    fetchData();
  }

  if (!hotelChoice) {
    return (
      <>
        <Container>
          <h1>Escolha de hotel e quarto</h1>
          <Content>
            <div>
              <span>
                Você precisa ter confirmado pagamento antes <br /> de fazer a escolha de hospedagem
              </span>
            </div>
          </Content>
        </Container>
      </>
    );
  }

  if (hotelChoice.Hosting && hotelChoice.Hosting.modality === 'Sem_Hotel') {
    return (
      <>
        <Container>
          <h1>Escolha de hotel e quarto</h1>
          <Content>
            <div>
              <span>
                Sua modalidade de ingresso não inclui hospedagem <br /> Prossiga para a escolha de atividades
              </span>
            </div>
          </Content>
        </Container>
      </>
    );
  }

  return (
    <>
      <Container>
        <h1>Escolha de hotel e quarto</h1>
        {reservationInfos.name ? (
          <>
            {renderReservationInfos(reservationInfos)}
            <ReservateButton onClick={changeroom}>TROCAR DE QUARTO</ReservateButton>
          </>
        ) : (
          <>
            <span className="choice">Primeiro, escolha seu hotel</span>
            <HotelContainer>
              {hotels && hotels.length > 0
                ? renderHotels(hotels, setHotels, setIsHotelSelected, setHotelRooms, setReservedAcommodation, token)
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
              <div className="roomsSection">{renderHotelRooms(hotelRooms, setHotelRooms, setReservedAcommodation)}</div>
              {reservedAcommodation ? (
                <ReservateButton onClick={() => reservateAcommodation()}>Reservar quarto</ReservateButton>
              ) : (
                <ReservateButton disabled>Selecione uma acomodação</ReservateButton>
              )}
            </RoomsContainer>
          </>
        )}
      </Container>
    </>
  );
}
