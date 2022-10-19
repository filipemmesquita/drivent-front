import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { getReservationTicketsModality } from '../../../services/reservationAPI';
import { ThreeCircles } from 'react-loader-spinner';

export default function Payment() {
  const [reservationTickets, setReservationTickets] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const ticketModality = await getReservationTicketsModality();
      const choicesTickets = ticketModality.map((ticket) => {
        return { ...ticket, choice: false };
      });

      setReservationTickets(choicesTickets);
    }
    fetchData();
  }, []);

  function capitalizeString(string) {
    return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
  }

  function choiceTicketModality(ticketId) {
    const choices = reservationTickets.map((ticket) => {
      if (ticket.id === ticketId) {
        return { ...ticket, choice: true };
      } else {
        return { ...ticket, choice: false };
      }
    });

    setReservationTickets(choices);
  }

  function renderTicketsModality() {
    if (reservationTickets && reservationTickets.length > 0) {
      const tickets = reservationTickets.map((ticket) => {
        return (
          <Ticket key={ticket.id} onClick={() => choiceTicketModality(ticket.id)} isChoice={ticket.choice}>
            <h2>{capitalizeString(ticket.modality)}</h2>
            <p className="price">R$ {ticket.price}</p>
          </Ticket>
        );
      });

      return tickets;
    } else {
      return 'Carregando...';
    }
  }
  return (
    <>
      <Container>
        <h1>Ingresso e pagamento</h1>
        <span>Primeiro, escolha sua modalidade de ingresso</span>
        <div className="ticketSection">{renderTicketsModality()}</div>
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

  .ticketSection {
    display: flex;
    gap: 24px;
    margin-top: 20px;
    cursor: pointer;
    transition: all linear 0.3s;
  }
`;

const Ticket = styled.div`
  width: 145px;
  height: 145px;
  border: 1px solid #cecece;
  border-radius: 20px;
  background-color: ${(props) => (props.isChoice ? '#FFEED2' : 'white')};
  box-shadow: ${(props) => (props.isChoice ? '2px 2px 2px 1px lightgray' : 'white')};

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 6px;

  .price {
    font-size: 14px;
    color: #898989;
  }
`;
