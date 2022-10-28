import { useContext } from 'react';

import AuthLayout from '../../layouts/Auth';

import { Row } from '../../components/Auth';

import EventInfoContext from '../../contexts/EventInfoContext';

import { useEffect } from 'react';
import instance from '../../services/api';

export default function Loading() {
  const { eventInfo } = useContext(EventInfoContext);

  const URL_PARAMS = new URLSearchParams(window.location.search);
  const code = URL_PARAMS.get('code');

  if(code) {
    useEffect(async() => {
      const oi = await instance.get('/auth/github/sign-in?code=' + code);
      console.log(oi);
    }, []);
  }
  
  return (
    <AuthLayout background={eventInfo.backgroundImageUrl}>
      <h1>loading</h1>
    </AuthLayout>
  );
}

