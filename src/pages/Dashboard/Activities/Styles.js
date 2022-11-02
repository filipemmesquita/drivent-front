import styled from 'styled-components';

const Container = styled.div`
  font-family: 'Roboto';
  display: flex;
  flex-direction: column;
  gap: 30px;

  h2 {
    font-size: 34px;
    font-weight: 400;
  }
`;
const FilterSection = styled.div`
  display: flex;
  gap: 20px;
`;

const Button = styled.div`
  width: 131px;
  height: 37px;

  background: #E0E0E0;
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.25);
  border-radius: 4px;

  display: flex;
  align-items:center;
  justify-content:center;
`;

const TrailsContainer = styled.div`
  display: flex;
`;

const Trail = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;

  h3 {
    font-size: 17px;
    color: #7b7b7b;
  }

  > div {
    border: 1px solid #d7d7d7;
    width: 290px;
    height: 390px;
    display: flex;
    flex-direction: column;
    padding: 10px;
    align-items: center;
    gap: 10px;
    overflow-y: scroll;

    :nth-child(n + 2) {
      margin-right: -1px;
    }

    ::-webkit-scrollbar {
      display: none;
    }

    -ms-overflow-style: none;  
    scrollbar-width: none;  

  }
`;

const Activitie = styled.div`
  height: ${(props) => `${props.duration * 80}px`};
  width: 265px;
  background: #f1f1f1;
  border-radius: 5px;
  display: flex;
  padding: 10px;

  h3,
  span {
    font-size: 12px;
    color: #343434;
    font-weight: 700;
    width: 90%;
  }

  div {
    height: ${(props) => `${props.duration * 60}px`};
  }

  .infos {
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 180px;
    border-right: 1px solid #cfcfcf;

    span {
      font-weight: 400;
    }
  }

  .vacancies {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    width: 30%;

    .icon {
      font-size: 20px;
    }

    .available {
      color: #078632;
      cursor: pointer;
    }

    .sold-off {
      color: #cc6666;
    }
  }
`;

export { Container, TrailsContainer, Trail, Activitie };
