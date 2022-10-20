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

const HostingContainer = styled.div`
  display: ${(props) => (props.withHotel ? 'block' : 'none')};
  margin-top: 44px;
`;

export { SummaryDisplay, ContentSection, HostingContainer };
