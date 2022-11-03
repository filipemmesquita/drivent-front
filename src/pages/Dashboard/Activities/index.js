import { Container } from './Styles';
import ActivitiesDays from './ActivitiesDays';
import ActivitiesFiltereds from './ActivitiesFIltereds';
import { useState } from 'react';

export default function Activities() {
  const [chosenDay, setChosenDay] = useState(false);
  return (
    <>
      <Container>
        <h2>Escolha de atividades</h2>
        <ActivitiesDays setChosenDay={setChosenDay}/>
        {chosenDay ? <ActivitiesFiltereds chosenDay={chosenDay} /> : ''} 
      </Container>
    </>
  );
}
