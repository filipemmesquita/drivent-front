import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { getReservationTicketsModality, getReservationHostingModality } from '../../../services/reservationApi';
import { HostingContainer } from './Styles';
import { renderTicketsModality } from './TicketFunctions';
import { renderHostingModality } from './HostingFunctions';
import Summary from '../../../components/Dashboard/Payment/Summary';
import useEnrollment from '../../../hooks/api/useEnrollment';
import PaymentArea from './PaymentArea';

export default function Payment() {
  const [reservationTickets, setReservationTickets] = useState([]);
  const [reservationHostings, setReservationHostings] = useState([]);
  const [withHotel, setWithHotel] = useState(false);
  const [paymentArea, setPaymentArea] = useState(false);
  const { getEnrollment } = useEnrollment();
  const [userRegistred, setUserRegistred] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        await getEnrollment();
        setUserRegistred(true);
      } catch (err) {}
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
          <span>Você precisa completar sua inscrição antes de prosseguir pra escolha de ingresso</span>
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
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  max-width: 400px;
  height: calc(100vh - 300px);
`;
