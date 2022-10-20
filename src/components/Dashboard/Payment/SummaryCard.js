import styled from 'styled-components';
import { ContentSection, SummaryDisplay } from '../../../pages/Dashboard/Payment/Styles';

export default function SummaryCard({ choiceTicket, choiceHosting }) {
  if (choiceTicket[0].modality === 'Online') {
    return (
      <SummaryDisplay>
        <span>{choiceTicket[0].modality}</span>
        <br />
        <span>R$ {choiceTicket[0].price}</span>
      </SummaryDisplay>
    );
  }
  else{
    return (
      <SummaryDisplay>
        <span>{choiceTicket[0].modality} + {choiceHosting[0].modality.replace('_', ' ')}</span>
        <br />
        <span>R$ {choiceTicket[0].price + choiceHosting[0].price}</span>
      </SummaryDisplay>
    );
  }
}
