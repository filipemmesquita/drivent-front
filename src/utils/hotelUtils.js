export function verifyIsAvailableRoom(acommodations) {
  const acommodationLength = acommodations.length;
  let ocuppedAcommodations = 0;
  for (let acommodation of acommodations) {
    if (acommodation.ocupped) {
      ocuppedAcommodations += 1;
    }
  }

  if (acommodationLength === ocuppedAcommodations) {
    return true;
  }

  return false;
}

export async function addChoicePropertyInHotelRooms(data) {
  for (let i = 0; i < data.length; i++) {
    const newAcommodations = [];
    for (let j = 0; j < data[i].acommodations.length; j++) {
      const acommodation = data[i].acommodations[j];
      if (!acommodation.ocupped) {
        newAcommodations.push({ ...acommodation, selected: false });
      } else {
        newAcommodations.push({ ...acommodation });
      }
    }

    data[i] = { ...data[i], acommodations: newAcommodations };
  }

  return data;
}

export async function addSelectedValueInHotelRoom(data) {
  for (let i = 0; i < data.length; i++) {
    const newAcommodations = [];
    for (let j = 0; j < data[i].acommodations.length; j++) {
      const acommodation = data[i].acommodations[j];
      if (!acommodation.ocupped) {
        newAcommodations.push({ ...acommodation, selected: true });
      } else {
        newAcommodations.push({ ...acommodation, selected: false });
      }
    }

    data[i] = { ...data[i], acommodations: newAcommodations };
  }

  return data;
}
