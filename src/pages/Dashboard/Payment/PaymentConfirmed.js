import { useState } from 'react';
import styled from 'styled-components';
import { AiFillCheckCircle } from 'react-icons/ai';
import { IconContext } from 'react-icons';

export default function PaymentConfirmed({ choiceTicket, choiceHosting }) {
  return (
    <Container>
      <IconWrapper>
        <IconContext.Provider value={{ color: '#36B853', size: '40' }}>
          <AiFillCheckCircle />
        </IconContext.Provider>
      </IconWrapper>
      <TextWrapper>
        <h5>Pagamento confirmado!</h5>
        <h6>Prossiga para escolha de hospedagem e atividades</h6>  
      </TextWrapper>
    </Container>
  );
}
const Container = styled.div`
  margin-top: 20px;
  display: flex;
  align-items: center;
`;
const IconWrapper=styled.div`
margin-right: 13px;
`;
const TextWrapper=styled.div`
line-height: 18.75px;
h5{
    font-size: 16px;
    font-weight: 700;
}
h6{
    font-size: 16px;
    font-weight: 400;
}
`;
