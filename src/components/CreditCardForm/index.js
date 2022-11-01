import { useState } from 'react';
import Cards from 'react-credit-cards';
import 'react-credit-cards/es/styles-compiled.css';
import styled from 'styled-components';
import * as cardUtils from '../../utils/cardUtils';
import FormValidations from './FormValidations';
import { toast } from 'react-toastify';

import useSaveTicketReservation from '../../hooks/api/useSaveTicketReservation';

import { useForm } from '../../hooks/useForm';
import Button from '../Form/Button';
import { ErrorMsg } from './ErrorMsg';

export default function CreditCardForm(props) {
  const { saveTicketReservationLoading, saveTicketReservation } = useSaveTicketReservation();
  const [card, setCard] = useState({
    cvc: '',
    expiry: '',
    name: '',
    number: '',
    focused: '',
  });

  const { handleSubmit, handleChange, data, errors, setData, customHandleChange } = useForm({
    validations: FormValidations,
    onSubmit: async(data) => {
      let totalPrice;
      let paymentData;
      let reserveData;
      if (props.choiceHosting[0]) {
        totalPrice = Number(props.choiceTicket[0].price) + Number(props.choiceHosting[0].price);
        paymentData = { ...data, totalPrice };
        reserveData = {
          ticketId: props.choiceTicket[0].id,
          hostingId: props.choiceHosting[0].id,
          totalPrice: totalPrice,
        };
      } else {
        totalPrice = Number(props.choiceTicket[0].price);
        paymentData = { ...data, totalPrice };
        reserveData = {
          ticketId: props.choiceTicket[0].id,
          hostingId: 1,
          totalPrice: totalPrice,
        };
      }

      try {
        console.log(paymentData); //substitute this with payment transaction
        await saveTicketReservation(reserveData);
        toast('Ingresso comprado com Sucesso!');
      } catch (err) {
        toast('Não foi possível comprar seu ingresso!');
      }
      await props.setPaymentConfirmed(true);
    },
    initialValues: {
      cvc: '',
      expiry: '',
      name: '',
      number: '',
    },
  });
  const handleCardChange = ({ target }) => {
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
  return (
    <form onSubmit={handleSubmit} noValidate>
      <PaymentCard>
        <div>
          <Cards cvc={card.cvc} expiry={card.expiry} name={card.name} number={card.number} focused={card.focused} />
        </div>

        <FormWrapper>
          <div>
            <InputWrapper>
              <input
                name="number"
                placeholder="Card Number"
                pattern="[\d| ]{16,22}"
                onChange={(e) => {
                  handleChange('number')(e);
                  handleCardChange(e);
                }}
                onFocus={(e) => handleInputFocus(e)}
                required
              />
              {errors.number && <ErrorMsg>{errors.number}</ErrorMsg>}
            </InputWrapper>
            <span>E.g: 49...,51...,36...,37...</span>
          </div>
          <InputWrapper>
            <input
              type="text"
              name="name"
              placeholder="Name"
              onChange={(e) => {
                handleChange('name')(e);
                handleCardChange(e);
              }}
              onFocus={(e) => handleInputFocus(e)}
              required
            />
            {errors.name && <ErrorMsg>{errors.name}</ErrorMsg>}
          </InputWrapper>
          <div>
            <InputWrapper>
              <input
                name="expiry"
                placeholder="Valid Thru"
                pattern="\d\d/\d\d"
                onChange={(e) => {
                  handleChange('expiry')(e);
                  handleCardChange(e);
                }}
                onFocus={(e) => handleInputFocus(e)}
                required
              />
              {errors.expiry && <ErrorMsg>{errors.expiry}</ErrorMsg>}
            </InputWrapper>
            <InputWrapper>
              <input
                type="number"
                name="cvc"
                placeholder="CVC"
                onChange={(e) => {
                  handleChange('cvc')(e);
                  handleCardChange(e);
                }}
                onFocus={(e) => handleInputFocus(e)}
                maxLength="3"
                minLength="3"
                required
              />
              {errors.cvc && <ErrorMsg>{errors.cvc}</ErrorMsg>}
            </InputWrapper>
          </div>
        </FormWrapper>
      </PaymentCard>
      <Container>
        <ConfirmButton type="submit" value="FINALIZAR PAGAMENTO" />
      </Container>
    </form>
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

export const InputWrapper = styled.div`
  > div {
    width: 100%;
  }
`;
