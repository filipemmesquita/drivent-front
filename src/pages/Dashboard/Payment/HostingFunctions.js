import { ContentSection } from './Styles';

function renderHostingModality(reservationHostings, setReservationHostings) {
  if (reservationHostings && reservationHostings.length > 0) {
    const hostings = reservationHostings.map((hosting) => {
      return (
        <ContentSection
          key={hosting.id}
          onClick={() => choiceHostingModality(hosting.id, reservationHostings, setReservationHostings)}
          isChoice={hosting.choice}
        >
          <h2>{hosting.modality.replace('_', ' ')}</h2>
          <p className="price">R$ {hosting.price}</p>
        </ContentSection>
      );
    });

    return hostings;
  } else {
    return 'Carregando...';
  }
}

function choiceHostingModality(hostingId, reservationHostings, setReservationHostings) {
  const choices = reservationHostings.map((hosting) => {
    if (hosting.id === hostingId) {
      return { ...hosting, choice: true };
    } else {
      return { ...hosting, choice: false };
    }
  });

  setReservationHostings(choices);
}

export { renderHostingModality };
