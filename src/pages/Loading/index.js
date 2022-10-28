import { useContext } from 'react';

import AuthLayout from '../../layouts/Auth';

import { Row } from '../../components/Auth';

import EventInfoContext from '../../contexts/EventInfoContext';

import { useEffect } from 'react';
import instance from '../../services/api';
import UserContext from '../../contexts/UserContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Loading() {
  const { eventInfo } = useContext(EventInfoContext);

  const URL_PARAMS = new URLSearchParams(window.location.search);
  const code = URL_PARAMS.get('code');

  const { setUserData } = useContext(UserContext);

  const navigate = useNavigate();

  useEffect(async() => {
    try {
      const { data } = await instance.get('/auth/github/sign-in?code=' + code);
      setUserData(data);
      toast('Login realizado com sucesso!');
      navigate('/dashboard');
    } catch (err) {
      toast('Não foi possível fazer o login!');
      navigate('/');
    }
  }, []);
  
  return (
    <AuthLayout background={eventInfo.backgroundImageUrl}>
      <h1>loading</h1>
    </AuthLayout>
  );
}

