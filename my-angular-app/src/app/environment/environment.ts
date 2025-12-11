export const environment = {
    production: false,
    oidc: {
      // Optional: fill with your IdP values if you enable SSO later
      issuer: 'https://YOUR_IDP_DOMAIN/.well-known/openid-configuration',
      clientId: 'your-client-id',
      redirectUri: window.location.origin + '/'
    }
  };
  