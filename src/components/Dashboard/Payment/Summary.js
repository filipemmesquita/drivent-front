import styled from 'styled-components';
import { ConfirmButton } from '../../../pages/Dashboard/Payment/Styles';

export default function Summary({ choiceTicket, choiceHosting, setPaymentArea }) {
  function paymentArea() {
    setPaymentArea(true);
  }
  console.log(choiceTicket);
  if (choiceTicket.length > 0) {
    if (choiceTicket[0].modality === 'Online') {
      return (
        <Container>
          <span>
            Fechado! O total ficou em <strong>R$ {choiceTicket[0].price}. </strong>Agora é só confirmar{' '}
          </span>
          <ConfirmButton onClick={paymentArea}>
            <h6>RESERVAR INGRESSO</h6>
          </ConfirmButton>
        </Container>
      );
    } else {
      if (choiceHosting.length > 0) {
        return (
          <Container>
            <span>
              Fechado! O total ficou em <strong>R$ {choiceTicket[0].price + choiceHosting[0].price}. </strong>Agora é só
              confirmar{' '}
            </span>
            <ConfirmButton onClick={paymentArea}>
              <h6>RESERVAR INGRESSO</h6>
            </ConfirmButton>
          </Container>
        );
      } else {
        return null;
      }
    }
  } else {
    return null;
  }
}

const Container = styled.div`
  margin-top: 44px;
`;
