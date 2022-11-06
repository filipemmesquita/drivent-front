import { TrailsContainer, Trail, Activitie } from './Styles';
import { getActivities } from '../../../services/activities';
import useToken from '../../../hooks/useToken';
import { useEffect, useState } from 'react';
import { IoCloseCircleOutline, IoEnterOutline } from 'react-icons/io5';
import { HiOutlineCheckCircle } from 'react-icons/hi';
import { subscribe, unsubscribe } from '../../../services/activities';
import { getActivitiesSubscriptionStatus } from '../../../utils/activitieUtils';

export default function ActivitiesFiltereds({ chosenDay }) {
  const token = useToken();
  const [activities, setActivities] = useState([]);
  useEffect(() => {
    async function fetchData() {
      const trails = await getActivities({ token, chosenDay });
      const newTrails = await getActivitiesSubscriptionStatus(trails, token);
      setActivities(newTrails);
    }
    fetchData();
  }, [chosenDay]);

  async function registerOnActivity(activityId) {
    await subscribe(activityId, token);
    const trails = await getActivities({ token, chosenDay });
    const newTrails = await getActivitiesSubscriptionStatus(trails, token);
    setActivities(newTrails);
  }

  async function unsubscribeFromActivity(activityId) {
    await unsubscribe(activityId, token);
    const trails = await getActivities({ token, chosenDay });
    const newTrails = await getActivitiesSubscriptionStatus(trails, token);
    setActivities(newTrails);
  }

  function renderActivitiesStates(activitie) {
    if (activitie.vacancies === 0) {
      return (
        <>
          <IoCloseCircleOutline className="icon sold-off" />
          <p className="sold-off">Esgotado</p>
        </>
      );
    } else if (activitie.isSubscribed) {
      return (
        <>
          <HiOutlineCheckCircle className="icon subscribed" onClick={() => unsubscribeFromActivity(activitie.id)} />
          <p className="available">Inscrito</p>
        </>
      );
    } else {
      return (
        <>
          <IoEnterOutline className="icon available" onClick={() => registerOnActivity(activitie.id)} />
          <p className="available">{activitie.vacancies} vagas</p>
        </>
      );
    }
  }

  function renderTrails() {
    if (activities && activities.length > 0) {
      return activities.map((trail) => {
        return (
          <Trail>
            <h3>{trail.location}</h3>
            <div>
              {trail.activities.map((activitie) => {
                return (
                  <Activitie duration={Math.floor(activitie.duration)} isSubscribed={activitie.isSubscribed}>
                    <div className="infos">
                      <h3>{activitie.title}</h3>
                      <span>
                        {activitie.startsAt} - {activitie.endsAt}
                      </span>
                    </div>
                    <div className="vacancies">{renderActivitiesStates(activitie)}</div>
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

  return <TrailsContainer>{renderTrails()}</TrailsContainer>;
}
