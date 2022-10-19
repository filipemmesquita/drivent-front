import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { getReservationTicketsModality, getReservationHostingModality } from '../../../services/reservationAPI';
import { HostingContainer } from './Styles';
import { renderTicketsModality } from './TicketFunctions';
import { renderHostingModality } from './HostingFunctions';

export default function Payment() {
  const [reservationTickets, setReservationTickets] = useState([]);
  const [reservationHostings, setReservationHostings] = useState([]);
  const [withHotel, setWithHotel] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const ticketsModality = await getReservationTicketsModality();
      const choicesTickets = ticketsModality.map((ticket) => {
        return { ...ticket, choice: false };
      });

      setReservationTickets(choicesTickets);
    }
    fetchData();
  }, []);

  useEffect(() => {
    async function fetchData() {
      const hostingsModality = await getReservationHostingModality();
      const choiceHosting = hostingsModality.map((hosting) => {
        return { ...hosting, choice: false };
      });
      console.log(hostingsModality);
      setReservationHostings(choiceHosting);
    }

    fetchData();
  }, [withHotel]);

  return (
    <>
      <Container>
        <h1>Ingresso e pagamento</h1>
        <div>
          <span>Primeiro, escolha sua modalidade de ingresso</span>
          <div className="contentSection">
            {renderTicketsModality(reservationTickets, setReservationTickets, setWithHotel)}
          </div>
        </div>
        <HostingContainer withHotel={withHotel}>
          <span>Ótimo! Agora escolha sua modalidade de hospedagem</span>
          <div className="contentSection">{renderHostingModality(reservationHostings, setReservationHostings)}</div>
        </HostingContainer>
      </Container>
    </>
  );
}

const Container = styled.div`
  font-family: 'Roboto', 'sans-serif';
  height: 100px;

  h1 {
    font-size: 34px;
    margin-bottom: 38px;
  }

  span {
    font-size: 20px;
    color: #8e8e8e;
  }

  .contentSection {
    display: flex;
    gap: 24px;
    margin-top: 20px;
  }
`;
