import styled from 'styled-components';

const ContentSection = styled.div`
  width: 145px;
  height: 145px;
  border: 1px solid #cecece;
  border-radius: 20px;
  background-color: ${(props) => (props.isChoice ? '#FFEED2' : 'white')};
  box-shadow: ${(props) => (props.isChoice ? '2px 2px 2px 1px lightgray' : 'white')};

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 6px;

  cursor: pointer;
  transition: all linear 0.3s;

  span {
    font-size: 20px;
    color: #8e8e8e;
  }

  .price {
    font-size: 14px;
    color: #898989;
  }
`;
const SummaryDisplay = styled.div`
  width: 290px;
  height: 145px;
  border: 1px solid #cecece;
  border-radius: 20px;
  background-color: #FFEED2;
  box-shadow: 2px 2px 2px 1px lightgray;
  margin: 17px 0px;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 6px;

  span {
    font-size: 20px;
    color: #8e8e8e;
  }

  .price {
    font-size: 14px;
    color: #898989;
  }
`;
const ConfirmButton = styled.div`
  width: 182px;
  height: 37px;
  margin-top: 14px;
  background-color: #e0e0e0;
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.25);
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  :hover {
    opacity: 0.7;
  }

  h6 {
    font-family: 'Roboto';
    font-style: normal;
    font-weight: 400;
    font-size: 14px;
    color: #000000;
  }
`;

const HostingContainer = styled.div`
  display: ${(props) => (props.withHotel ? 'block' : 'none')};
  margin-top: 44px;
`;

export { SummaryDisplay, ContentSection, HostingContainer, ConfirmButton };
