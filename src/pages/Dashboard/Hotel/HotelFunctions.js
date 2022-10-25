import { HotelSection, RoomSection, InfosReservationSection } from './Styles';
import { getHotelRooms } from '../../../services/hotelAPI';
import { HiOutlineUser, HiUser } from 'react-icons/hi';
import { verifyIsAvailableRoom } from '../../../utils/hotelUtils';

export function renderHotels(hotelsArr, setHotels, setIsHotelSelected, setHotelRooms, setReservedAcommodation, token) {
  const hotels = hotelsArr.map((hotel) => {
    return (
      <HotelSection
        key={hotel.id}
        isSelected={hotel.choice}
        onClick={() =>
          choiceHotel(hotel.id, hotelsArr, setHotels, setIsHotelSelected, setHotelRooms, setReservedAcommodation, token)
        }
      >
        <div className="hotelInfos">
          <img src={hotel.imageUrl} />
          <h2>{hotel.name}</h2>
          <div>
            <h3>Tipos de acomodação:</h3>
            <span>{hotel.type}</span>
          </div>
          <div>
            <h3>Vagas disponíveis:</h3>
            <span>{hotel.availableVacancies}</span>
          </div>
        </div>
      </HotelSection>
    );
  });

  return hotels;
}

async function choiceHotel(
  hotelId,
  hotels,
  setHotels,
  setIsHotelSelected,
  setHotelRooms,
  setReservedAcommodation,
  token
) {
  const choices = hotels.map((hotel) => {
    if (hotel.id === hotelId) {
      async function getRooms() {
        const response = await getHotelRooms(hotelId, token);
        setHotelRooms(response);
      }
      setReservedAcommodation(null);
      getRooms();
      setIsHotelSelected(true);
      return { ...hotel, choice: true };
    } else {
      return { ...hotel, choice: false };
    }
  });

  setHotels(choices);
}

export function renderHotelRooms(hotelRooms, setHotelRooms, setReservedAcommodation) {
  const rooms = hotelRooms.map((room) => {
    return (
      <RoomSection
        key={room.id}
        isAllRoomOcupped={verifyIsAvailableRoom(room.acommodations)}
        isSelected={room.isSelected}
      >
        <span className="roomNumber">{room.roomNumber}</span>
        <div className="acommodations">
          {room.acommodations.map((acommodation) => {
            return (
              <div>
                {verifyIsAvailableRoom(room.acommodations) ? (
                  <button disabled>
                    {' '}
                    <HiUser className="icon allFilled" />
                  </button>
                ) : acommodation.ocupped ? (
                  <button disabled>
                    <HiUser className="icon ocupped" />
                  </button>
                ) : (
                  <button
                    onClick={() =>
                      selectAcommodation(
                        acommodation.acommodationId,
                        room.id,
                        hotelRooms,
                        setHotelRooms,
                        setReservedAcommodation
                      )
                    }
                  >
                    {acommodation.selected ? (
                      <HiUser className="icon selected" />
                    ) : (
                      <HiOutlineUser className={'icon available'} />
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </RoomSection>
    );
  });

  return rooms;
}

function selectAcommodation(acommodationId, roomId, hotelRooms, setHotelRooms, setReservedAcommodation) {
  const selectedRooms = hotelRooms.map((room) => {
    if (room.id === roomId) {
      room = { ...room, isSelected: true };
    } else {
      room = { ...room, isSelected: false };
    }
    const newAcommodations = room.acommodations.map((acommodation) => {
      if (acommodation.acommodationId === acommodationId) {
        setReservedAcommodation(acommodationId);
        return { ...acommodation, selected: true };
      } else {
        return { ...acommodation, selected: false };
      }
    });
    return { ...room, acommodations: newAcommodations };
  });

  setHotelRooms(selectedRooms);
}

export function renderReservationInfos(reservationInfos) {
  const { imageUrl, name, roomNumber, modalityType, confirmedPeoples } = reservationInfos;

  return (
    <>
      <span className="choice">Você já escolheu seu quarto:</span>
      <InfosReservationSection>
        <div className="hotelInfos">
          <img src={imageUrl} />
          <h2>{name}</h2>
          <div>
            <h3>Quarto Reservado</h3>
            <span>
              {roomNumber} {`(${modalityType})`}
            </span>
          </div>
          <div>
            <h3>Pessoas no seu quarto</h3>
            <span>{confirmedPeoples > 0 ? `Você e mais ${confirmedPeoples}` : 'Somente você'}</span>
          </div>
        </div>
      </InfosReservationSection>
    </>
  );
}
