import styled from 'styled-components';

export default function Summary({ choiceTicket, choiceHosting, setPaymentArea }) {
  function paymentArea() {
    setPaymentArea(true);
  }

  if (choiceTicket.length > 0) {
    if (choiceTicket[0].modality === 'Online') {
      return (
        <Container>
          <span>
            Fechado! O total ficou em <strong>R$ {choiceTicket[0].price}. </strong>Agora é só confirmar{' '}
          </span>
          <Button onClick={paymentArea}>
            <h6>RESERVAR INGRESSO</h6>
          </Button>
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
            <Button onClick={paymentArea}>
              <h6>RESERVAR INGRESSO</h6>
            </Button>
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

const Button = styled.div`
  width: 182px;
  height: 37px;
  margin-top: 14px;
  background-color: #e0e0e0;
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.25);
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  :hover {
    opacity: 0.7;
  }

  h6 {
    font-family: 'Roboto';
    font-style: normal;
    font-weight: 400;
    font-size: 14px;
    color: #000000;
  }
`;
