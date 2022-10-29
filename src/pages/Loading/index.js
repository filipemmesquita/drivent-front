import { useContext } from 'react';

import AuthLayout from '../../layouts/Auth';

import EventInfoContext from '../../contexts/EventInfoContext';

import { useEffect } from 'react';
import instance from '../../services/api';
import UserContext from '../../contexts/UserContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { AiFillGithub } from 'react-icons/ai';
import styled from 'styled-components';

export default function Loading() {
  const { eventInfo } = useContext(EventInfoContext);

  const URL_PARAMS = new URLSearchParams(window.location.search);
  const code = URL_PARAMS.get('code');

  const { setUserData } = useContext(UserContext);

  const navigate = useNavigate();

  if(!code) {
    navigate('/');
  }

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
      <Container>

        <h1>Estamos preparando a sua melhor experiência</h1>
        <AiFillGithub className='git' fontSize={250} />
      </Container>
    </AuthLayout>
  );
}

const Container = styled.div`
    height:100%;
    .git {
        margin-top:20px;
        @keyframes go-back {
        from {
            transform: translateY(30px);
        }
        to {
            transform: translateY(0px);
        }
        }
        animation: go-back 1s infinite alternate;
    }
`;

