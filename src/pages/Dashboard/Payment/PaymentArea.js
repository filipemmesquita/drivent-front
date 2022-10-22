import { useState } from 'react';
import Cards from 'react-credit-cards';
import 'react-credit-cards/es/styles-compiled.css';
import styled from 'styled-components';
import SummaryCard from '../../../components/Dashboard/Payment/SummaryCard';
import PaymentConfirmed from './PaymentConfirmed';
import * as cardUtils from '../../../utils/cardUtils.js';

export default function PaymentArea({ choiceTicket, choiceHosting }) {
  const [card, setCard] = useState({
    cvc: '',
    expiry: '',
    name: '',
    number: '',
    focused: '',
  });
  const handleInputChange = ({ target }) => {
    if (target.name === 'number') {
      target.value = cardUtils.formatCreditCardNumber(target.value);
    } else if (target.name === 'expiry') {
      target.value = cardUtils.formatExpirationDate(target.value);
    } else if (target.name === 'cvc') {
      target.value = cardUtils.formatCVC(target.value);
    } else if (target.name === 'name') {
      target.value = cardUtils.formatName(target.value);
    }

    setCard({ ...card, [target.name]: target.value });
  };
  const handleInputFocus = ({ target }) => {
    setCard({
      ...card,
      focused: target.name,
    });
  };
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    //placeholder function
    setPaymentConfirmed(true);
  }
  // eslint-disable-next-line no-console

  return (
    <>
      <span>Ingresso Escolhido</span>
      <SummaryCard choiceTicket={choiceTicket} choiceHosting={choiceHosting} />
      <span>Pagamento</span>
      {paymentConfirmed ? (
        <PaymentConfirmed choiceTicket={choiceTicket} choiceHosting={choiceHosting} />
      ) : (
        <>
          <form onSubmit={handleSubmit}>
            <PaymentCard>
              <div>
                <Cards
                  cvc={card.cvc}
                  expiry={card.expiry}
                  name={card.name}
                  number={card.number}
                  focused={card.focused}
                />
              </div>

              <FormWrapper>
                <div>
                  <input
                    name="number"
                    placeholder="Card Number"
                    pattern="[\d| ]{16,22}"
                    onChange={(e) => handleInputChange(e)}
                    onFocus={(e) => handleInputFocus(e)}
                    minLength="16"
                    required
                  />
                  <span>E.g: 49...,51...,36...,37...</span>
                </div>
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  onChange={(e) => handleInputChange(e)}
                  onFocus={(e) => handleInputFocus(e)}
                  required
                />
                <div>
                  <input
                    name="expiry"
                    placeholder="Valid Thru"
                    pattern="\d\d/\d\d"
                    onChange={(e) => handleInputChange(e)}
                    onFocus={(e) => handleInputFocus(e)}
                    required
                  />
                  <input
                    type="number"
                    name="cvc"
                    placeholder="CVC"
                    onChange={(e) => handleInputChange(e)}
                    onFocus={(e) => handleInputFocus(e)}
                    required
                  />
                </div>
              </FormWrapper>
            </PaymentCard>
            <Container>
              <ConfirmButton type="submit" value="FINALIZAR PAGAMENTO" />
            </Container>
          </form>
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
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`;
const FormWrapper = styled.div`
  width: 100%;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  input {
    border-radius: 10px;
    border-color: #8e8e8e;
    padding: 10px;
    width: 100%;
    height: 42px;
  }
  > * {
    &:nth-child(3) {
      display: flex;
      gap: 10px;
      input {
        max-width: 50%;
      }
    }
  }
  > * {
    &:first-child {
      input {
        margin-bottom: 5px;
      }
      span {
        font-size: 14px;
      }
    }
  }
`;

const ConfirmButton = styled.input`
  width: 182px;
  height: 37px;
  margin-top: 14px;
  background-color: #e0e0e0;
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.25);
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-style: none;

  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  font-family: 'Roboto';

  color: #000000;
  cursor: pointer;
  :hover {
    opacity: 0.7;
  }
`;
