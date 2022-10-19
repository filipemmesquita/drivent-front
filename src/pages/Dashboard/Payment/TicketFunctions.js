import { ContentSection } from './Styles';

function renderTicketsModality(reservationTickets, setReservationTickets, setWithHotel) {
  if (reservationTickets && reservationTickets.length > 0) {
    const tickets = reservationTickets.map((ticket) => {
      return (
        <ContentSection
          key={ticket.id}
          onClick={() => choiceTicketModality(ticket.id, reservationTickets, setReservationTickets, setWithHotel)}
          isChoice={ticket.choice}
        >
          <h2>{ticket.modality}</h2>
          <p className="price">R$ {ticket.price}</p>
        </ContentSection>
      );
    });

    return tickets;
  } else {
    return 'Carregando...';
  }
}

function choiceTicketModality(ticketId, reservationTickets, setReservationTickets, setWithHotel) {
  const choices = reservationTickets.map((ticket) => {
    if (ticket.id === ticketId) {
      if (ticket.modality === 'Presencial') {
        setWithHotel(true);
      } else {
        setWithHotel(false);
      }
      return { ...ticket, choice: true };
    } else {
      return { ...ticket, choice: false };
    }
  });

  setReservationTickets(choices);
}

export { renderTicketsModality };
