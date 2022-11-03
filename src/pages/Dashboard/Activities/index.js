import { Container, Content } from './Styles';
import ActivitiesDays from './ActivitiesDays';
import ActivitiesFiltereds from './ActivitiesFIltereds';
import { useEffect, useState } from 'react';
import { getPaidReservation } from '../../../services/ticketReservationApi';
import { toast } from 'react-toastify';

export default function Activities() {
  const [chosenDay, setChosenDay] = useState(false);
  const [paidOut, setPaidOut] = useState('');
  const { token } = JSON.parse(localStorage.getItem('userData'));

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await getPaidReservation(token);
        setPaidOut(response);
      } catch (err) {
        toast('Não foi possível obter a reserva paga');
      }
    }
    fetchData();
  }, []);

  if (!paidOut) {
    return (
      <>
        <Container>
          <h1>Escolha de atividades</h1>
          <Content>
            <div>
              <span>
                Você precisa ter confirmado pagamento antes <br /> de fazer a escolha de atividades
              </span>
            </div>
          </Content>
        </Container>
      </>
    );
  }

  if (paidOut.Ticket && paidOut.Ticket.modality === 'Online') {
    return (
      <>
        <Container>
          <h1>Escolha de atividades</h1>
          <Content>
            <div>
              <span>
                Sua modalidade de ingresso não necessita escolher
                <br /> atividade. Você terá acesso a todas as atividades.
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
        <h2>Escolha de atividades</h2>
        <ActivitiesDays setChosenDay={setChosenDay} />
        {chosenDay ? <ActivitiesFiltereds chosenDay={chosenDay} /> : ''}
      </Container>
    </>
  );
}
