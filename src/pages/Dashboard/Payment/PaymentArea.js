import { useState } from 'react';
import Cards from 'react-credit-cards';
import 'react-credit-cards/es/styles-compiled.css';
import styled from 'styled-components';

export default function PaymentArea() {
  const [card, setCard] = useState (
    {
      cvc: '',
      expiry: '',
      name: '',
      number: '',
      focused: ''
    });
        
  const handleInputChange = (e) => {
    const { name, value } = e.target;          
    setCard({ ...card, [name]: value });
  };
  const handleInputFocus = ({ target }) => {
    setCard({
      ...card, focused: target.name
    });
  };
  return (
    <>
      <span>Pagamento</span>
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
        <Form>
          <div>
            <input
              type="number"
              name="number"
              placeholder="Card Number"
              onChange={(e) => handleInputChange(e)}
              onFocus={(e) => handleInputFocus(e)}
            />
            <span>E.g: 49...,51...,36...,37...</span>

          </div>
          <input
            type="text"
            name="name"
            placeholder="Name"
            onChange={(e) => handleInputChange(e)}
            onFocus={(e) => handleInputFocus(e)}
          />
          <div>
            <input
              type="text"
              name="expiry"
              placeholder="Valid Thru"
              onChange={(e) => handleInputChange(e)}
              onFocus={(e) => handleInputFocus(e)}
            />
            <input
              type="number"
              name="cvc"
              placeholder="CVC"
              onChange={(e) => handleInputChange(e)}
              onFocus={(e) => handleInputFocus(e)}
            />
          </div>
        </Form>
      </PaymentCard>
    </>
  );
}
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
  display:flex;
  flex-direction:column;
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
        display:flex;
        gap: 10px;
        input {
        max-width: 50%;
    }
    }
  }
  > * {
    &:first-child {
        input {
            margin-bottom:5px;
        }
        span {
            font-size: 14px;
        }
    }
  }
`;
