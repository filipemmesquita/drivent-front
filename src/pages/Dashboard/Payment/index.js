import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { getReservationTicketsModality, getReservationHostingModality } from '../../../services/ticketReservationApi';
import { HostingContainer } from './Styles';
import { renderTicketsModality } from './TicketFunctions';
import { renderHostingModality } from './HostingFunctions';
import Summary from '../../../components/Dashboard/Payment/Summary';
import useEnrollment from '../../../hooks/api/useEnrollment';
import PaymentArea from './PaymentArea';
import { getPaidReservation } from '../../../services/ticketReservationApi';
import useToken from '../../../hooks/useToken';

export default function Payment() {
  const [reservationTickets, setReservationTickets] = useState([]);
  const [reservationHostings, setReservationHostings] = useState([]);
  const [withHotel, setWithHotel] = useState(false);
  const [paymentArea, setPaymentArea] = useState(false);
  const { getEnrollment } = useEnrollment();

  const [userRegistred, setUserRegistred] = useState(false);
  const [alreadyPaid, setAlreadyPaid] = useState(false);
  const token = useToken();

  useEffect(() => {
    async function fetchData() {
      try {
        const dataUser = await getEnrollment();
        if(dataUser) setUserRegistred(true);
      } catch (err) {
        
      }
    }
    fetchData();
  }, []);
  useEffect(() => {
    async function fetchData() {
      const response = await getPaidReservation(token);
      if (response) {
        setAlreadyPaid(true);
      }
    }
    fetchData();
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

  if (!userRegistred) {
    return (
      <Container>
        <h1>Ingresso e pagamento</h1>
        <WarnRegistration>
          <div>
            <span>Você precisa completar sua inscrição antes de prosseguir pra escolha de ingresso</span>
          </div>
        </WarnRegistration>
      </Container>
    );
  }
  if (alreadyPaid) {
    return (
      <Container>
        <h1>Ingresso e pagamento</h1>
        <WarnRegistration>
          <div>
            <span>Você já tem um ingresso reservado! Vá para escolha de hotel!</span>
          </div>
        </WarnRegistration>
      </Container>
    );
  }

  return (
    <>
      <Container>
        <h1>Ingresso e pagamento</h1>

        {paymentArea ? (
          <PaymentArea choiceTicket={choiceTicket} choiceHosting={choiceHosting} />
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
            <Summary choiceTicket={choiceTicket} choiceHosting={choiceHosting} setPaymentArea={setPaymentArea} />{' '}
          </>
        )}
      </Container>
    </>
  );
}

const Container = styled.div`
  font-family: 'Roboto', 'sans-serif';
  height: 80%;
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

const WarnRegistration = styled.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  div {
    max-width:500px;
    text-align: center;
  }
  span {
    font-style: normal;
    font-weight: 400;
    font-size: 20px;
    line-height: 23px;
    color: #8e8e8e;
  }
`;
