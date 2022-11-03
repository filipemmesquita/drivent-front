import styled from 'styled-components';

const Container = styled.div`
  font-family: 'Roboto';
  height: 80%;
  h1 {
    color: black;
    font-size: 34px;
    margin-bottom: 36px;
  }

  .choice {
    color: #8e8e8e;
    font-size: 23px;
  }
`;

const Content = styled.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  div {
    text-align: center;
  }
  span {
    font-style: normal;
    font-weight: 400;
    font-size: 20px;
    line-height: 23px;
    color: #8e8e8e;
  }
`;

export { Container, Content };
