import {  TrailsContainer, Trail, Activitie } from './Styles';
import { getActivities } from '../../../services/activities';
import useToken from '../../../hooks/useToken';
import { useEffect, useState } from 'react';
import { IoCloseCircleOutline, IoEnterOutline } from 'react-icons/io5';

export default function ActivitiesFiltereds({ chosenDay }) {
  const token = useToken();
  const [activities, setActivities] = useState([]);
  useEffect(() => {
    async function fetchData() {
      const response = await getActivities({ token, chosenDay });
      setActivities(response);
    }
    fetchData();
  }, [chosenDay]);

  function renderTrails() {
    if (activities && activities.length > 0) {
      return activities.map((trail) => {
        return (
          <Trail>
            <h3>{trail.location}</h3>
            <div>
              {trail.activities.map((activitie) => {
                return (
                  <Activitie duration={Math.floor(activitie.duration)}>
                    <div className="infos">
                      <h3>{activitie.title}</h3>
                      <span>
                        {activitie.startsAt} - {activitie.endsAt}
                      </span>
                    </div>
                    <div className="vacancies">
                      <p>
                        {activitie.vacancies > 0 ? (
                          <IoEnterOutline className="icon available" />
                        ) : (
                          <IoCloseCircleOutline className="icon sold-off" />
                        )}
                      </p>
                      {activitie.vacancies > 0 ? <p className='available'>{activitie.vacancies} vagas</p> : <p className='sold-off'>Esgotado</p>}
                    </div>
                  </Activitie>
                );
              })}
            </div>
          </Trail>
        );
      });
    } else {
      return 'Carregando...';
    }
  }

  return (
    <TrailsContainer>{renderTrails()}</TrailsContainer>
  );
}
