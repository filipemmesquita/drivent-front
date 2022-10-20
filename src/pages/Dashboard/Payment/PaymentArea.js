import { useState } from 'react';
import Cards from 'react-credit-cards';
import 'react-credit-cards/es/styles-compiled.css';
import styled from 'styled-components';
import SummaryCard from '../../../components/Dashboard/Payment/SummaryCard';
import PaymentConfirmed from './PaymentConfirmed';
import { ConfirmButton } from './Styles';

export default function PaymentArea({ choiceTicket, choiceHosting }) {
  const [card, setCard] = useState (
    {
      cvc: '',
      expiry: '',
      name: '',
      number: '',
    });
        
  const handleInputChange = (e) => {
    const { name, value } = e.target;          
    setCard({ ...card, [name]: value });
  };
  const [paymentConfirmed, setPaymentConfirmed]=useState(false);

  function handleButton() {
    //placeholder function
    setPaymentConfirmed(true);
  }
  // eslint-disable-next-line no-console
  console.log(card);
  return (
    <>
      <span>Ingresso Escolhido</span>
      <SummaryCard choiceTicket={choiceTicket} choiceHosting={choiceHosting} />
      <span>Pagamento</span>
      {paymentConfirmed ? (
        <PaymentConfirmed choiceTicket={choiceTicket} choiceHosting={choiceHosting} />
      ) : (
        <>
          <PaymentCard>
            <div>
              <Cards
                cvc={card.cvc}
                expiry={card.expiry}
                name={card.name}
                number={card.number} 
              />
            </div>
            <Form>
              <input
                type="tel"
                name="number"
                placeholder="Card Number"
                onChange={(e) => handleInputChange(e)}
              />
            </Form>
          </PaymentCard>
          <Container>
            <ConfirmButton onClick={handleButton}>
              <h6>FINALIZAR PAGAMENTO</h6>
            </ConfirmButton>
          </Container>
        </>
      )}      
    </>
  );
}
const Container = styled.div`
  margin-top: 44px;
`;
const PaymentCard = styled.div`
  padding-top: 20px;
  width: 100%;
  max-width: 670px;
  display:flex;
  flex-direction:row;
  justify-content: space-between;
`;
const Form = styled.form`
  width: 100%;
  padding-left: 20px;
  input {
    border-radius: 10px;
    border-color: #8e8e8e;
    padding: 10px;
    width: 100%;
    height: 40px;
  }
`;
