import { useState } from 'react';
import CreditCardForm from '../../../components/CreditCardForm';
import SummaryCard from '../../../components/Dashboard/Payment/SummaryCard';
import PaymentConfirmed from './PaymentConfirmed';

export default function PaymentArea({ choiceTicket, choiceHosting }) {
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);

  return (
    <>
      <span>Ingresso Escolhido</span>
      <SummaryCard choiceTicket={choiceTicket} choiceHosting={choiceHosting} />
      <span>Pagamento</span>
      {paymentConfirmed ? (
        <PaymentConfirmed choiceTicket={choiceTicket} choiceHosting={choiceHosting} />
      ) : (
        <CreditCardForm choiceTicket={choiceTicket} choiceHosting={choiceHosting} setPaymentConfirmed={setPaymentConfirmed} />
      )}
    </>
  );
}
