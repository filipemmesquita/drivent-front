export default function useGithubOAuth() {
  const URL_PARAMS = new URLSearchParams(window.location.search);
  const githubToken = URL_PARAMS.get('token');
  const githubEmail = URL_PARAMS.get('email');
  const githubUserId = URL_PARAMS.get('userId');
  let userData = false;
  
  if(githubToken) {
    userData = {
      token: githubToken,
      user: {
        userId: githubUserId,
        email: githubEmail
      }
    };
  }

  return userData;
}
