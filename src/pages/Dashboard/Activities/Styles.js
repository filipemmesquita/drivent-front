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

const FilterSection = styled.div``;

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

  >div {
    border: 1px solid #d7d7d7;
    width: 290px;
    height: 390px;
    display: flex;
    flex-direction: column;
    padding-top:10px;
    align-items: center;
    gap:10px;
    :nth-child(n + 2) {
      margin-right: -1px;
    }
  }
`;

const Activitie = styled.div`
    height: 80px;
    width: 265px;
    background: #F1F1F1;
    border-radius: 5px;
    display: flex;
    padding:10px;

  h3, span{
    font-size: 12px;
    color:#343434;
    font-weight: 700;
  }

  div{
    height: 60px;
  }

    .infos{
      display: flex;
      flex-direction: column;
      gap:8px;
      width:180px;
      border-right: 2px solid #CFCFCF;

      span{
        font-weight: 400;
      }
    }

    .vacancies{
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-size:11px;
      width: 30%;

      .icon{
        font-size:20px;
      }

      .available{
        color:#078632;
        cursor:pointer;
      }

      .sold-off{
        color:#CC6666;
      }
    }
`;

export { Container, FilterSection, TrailsContainer, Trail, Activitie };
