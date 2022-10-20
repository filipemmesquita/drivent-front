/* eslint-disable no-console */
/* eslint-disable no-undef */
import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { getReservationTicketsModality, getReservationHostingModality } from '../../../services/reservationAPI';
import { HostingContainer } from './Styles';
import { renderTicketsModality } from './TicketFunctions';
import { renderHostingModality } from './HostingFunctions';
import Resume from '../../../components/Dashboard/Payment/Resume';
import useEnrollment from '../../../hooks/api/useEnrollment';

export default function Payment() {
  const [reservationTickets, setReservationTickets] = useState([]);
  const [reservationHostings, setReservationHostings] = useState([]);
  const [withHotel, setWithHotel] = useState(false);
  const [paymentArea, setPaymentArea] = useState(false);
  const { getEnrollment } = useEnrollment();

  useEffect(async() => {
    try {
      await getEnrollment();
    } catch (err) {
      console.log(err);
    }
  }, []);

  let choiceTicket = [];
  let choiceHosting = [];

  if (reservationTickets.length > 0 && reservationHostings.length > 0) {
    choiceTicket = reservationTickets.filter((item) => item.choice === true);
    choiceHosting = reservationHostings.filter((item) => item.choice);
  }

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
      setReservationHostings(choiceHosting);
    }

    fetchData();
  }, [withHotel]);

  return (
    <>
      <Container>
        <h1>Ingresso e pagamento</h1>

        {paymentArea ? (
          <></> // Código da area de pagamento deve vir aqui!
        ) : (
          <>
            {' '}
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
            <Resume choiceTicket={choiceTicket} choiceHosting={choiceHosting} setPaymentArea={setPaymentArea} />{' '}
          </>
        )}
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
