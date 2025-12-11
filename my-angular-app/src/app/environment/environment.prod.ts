export const environment = {
    production: true,
    oidc: {
      issuer: 'https://YOUR_IDP_DOMAIN/.well-known/openid-configuration',
      clientId: 'your-client-id',
      redirectUri: window.location.origin + '/'
    }
  };
  