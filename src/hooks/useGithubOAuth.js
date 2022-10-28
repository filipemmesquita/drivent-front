import api from '../services/api';

export default async function useGithubOAuth() {
  const URL_PARAMS = new URLSearchParams(window.location.search);
  const code = URL_PARAMS.get('code');

  let userData = false;
  
  if(code) {
    const oi = await api.get('/auth/github/sign-in?code=' + code);
    console.log('/auth/github/sign-in?code=' + code);
    console.log(oi);
  }

  return userData;
}
