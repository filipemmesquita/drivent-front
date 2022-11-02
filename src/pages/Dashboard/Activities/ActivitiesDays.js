import { useState } from 'react';
import { useEffect } from 'react';
import styled from 'styled-components';
import useToken from '../../../hooks/useToken';
import { getActivitiesDays } from '../../../services/activities';

export default function ActivitiesDays() {
  const token = useToken();

  const [days, setDays] = useState(false);
  const [clickId, setClickId] = useState(-1);

  useEffect(() => {
    async function fetchData() {
      const response = await getActivitiesDays(token);
      setDays(response);
    }
    fetchData();
  }, []);

  if(!days) {
    return 'Carregando...';
  }
  return(
    <Container>
      {days.map((day, index) => {
        return clickId === index ?
          <Button color='#FFD37D' onClick={() => setClickId(-1)}>
            {day}
          </Button>
          :
          <Button color='#E0E0E0' onClick={() => setClickId(index)}>
            {day}
          </Button>;
      }
      )}
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  gap: 20px;
`;

const Button = styled.div`
  width: 131px;
  height: 37px;

  background: ${(props) => props.color};
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.25);
  border-radius: 4px;

  display: flex;
  align-items:center;
  justify-content:center;

  cursor:pointer;
`;
