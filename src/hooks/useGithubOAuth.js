import qs from 'query-string';
export default function useGithubOAuth() {
  const redirectToGithub = () => {
    const GITHUB_AUTH_URL = 'https://github.com/login/oauth/authorize';
    
    const params = {
      response_type: 'code',
      scope: 'user public_repo',
      client_id: process.env.REACT_APP_CLIENT_ID,
      redirect_uri: process.env.REACT_APP_REDIRECT_URL,
      state: 'drivent'
    };
      
    const queryStrings = qs.stringify(params);
    const authorizationUrl = `${GITHUB_AUTH_URL}?${queryStrings}`;
    window.location.href = authorizationUrl;
  };  
  return { redirectToGithub };
}
