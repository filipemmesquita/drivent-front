import { HotelSection } from './Styles';

export function renderHotels(hotelsArr, setHotels) {
  const hotels = hotelsArr.map((hotel) => {
    return (
      <HotelSection key={hotel.id} isSelected={hotel.choice} onClick={() => choiceHotel(hotel.id, hotelsArr, setHotels)}>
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

function choiceHotel(hotelId, hotels, setHotels) {
  const choices = hotels.map((hotel) => {
    if (hotel.id === hotelId) {
      return { ...hotel, choice: true };
    } else {
      return { ...hotel, choice: false };
    }
  });

  setHotels(choices);
}
