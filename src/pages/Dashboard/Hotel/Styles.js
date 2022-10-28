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

const HotelContainer = styled.div`
  display: flex;
  gap: 20px;
  margin-top: 18px;
`;

const HotelSection = styled.div`
  width: 196px;
  height: 264px;
  background-color: ${(props) => (props.isSelected ? '#FFEED2' : '#F1F1F1')};
  box-shadow: ${(props) => (props.isSelected ? '2px 2px 2px 1px lightgray' : 'white')};
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  .hotelInfos {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    gap: 14px;

    img {
      width: 168px;
      height: 109px;
      border-radius: 5px;
    }

    h2 {
      font-size: 20px;
      font-weight: 400;
      color: #343434;
    }

    span,
    h3 {
      font-size: 12px;
      color: #3c3c3c;
    }

    h3 {
      font-weight: bold;
    }
  }

  cursor: pointer;
`;

const RoomsContainer = styled.div`
  display: ${(props) => (props.isHotelSelected ? 'flex' : 'none')};
  flex-direction: column;
  gap: 15px;
  margin-top: 40px;
  .title {
    font-size: 20px;
    color: #8e8e8e;
  }

  .roomsSection {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    row-gap: 10px;
  }

  .legend {
    display: flex;
    gap: 16px;

    div {
      display: flex;
      align-items: center;
    }

    .icon {
      font-size: 20px;
    }

    .allOcuppedIcon {
      color: #9d9d9d;
    }
  }
`;

const RoomSection = styled.div`
  width: 190px;
  height: 45px;
  border-radius: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid #cecece;
  padding: 0px 10px;
  background-color: ${(props) => (props.isAllRoomOcupped ? '#CECECE' : props.isSelected ? '#FFEED2' : 'none')};
  color: ${(props) => (props.isAllRoomOcupped ? '#9D9D9D' : 'black')};

  .acommodations {
    display: flex;
    gap: 7px;
  }

  .icon {
    width: 20px;
    height: 20px;
  }

  button {
    background: none;
    border: none;
  }

  .available {
    cursor: pointer;
  }

  .available,
  .ocupped {
    color: black;
  }

  .roomNumber {
    font-size: 16px;
    font-weight: bold;
  }

  .selected {
    color: #ff4791;
  }
`;

const ReservateButton = styled.button`
  width: 182px;
  height: 37px;
  background: #e0e0e0;
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.25);
  border-radius: 4px;
  border: none;
  margin-bottom: 40px;

  font-size: 14px;
  font-family: 'Roboto';
  cursor: pointer;

  :hover {
    background-color: lightgray;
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

const InfosReservationSection = styled(HotelSection)`
  background-color: #ffeed2;
  margin-top: 14px;
  margin-bottom: 20px;
`;

export {
  Container,
  HotelContainer,
  HotelSection,
  RoomsContainer,
  RoomSection,
  ReservateButton,
  InfosReservationSection,
  Content,
};
