import type { Configuration, PopupRequest } from '@azure/msal-browser';

// Configuración de MSAL
export const msalConfig: Configuration = {
  auth: {
    clientId: import.meta.env.VITE_MICROSOFT_CLIENT_ID || '',
    authority: `https://login.microsoftonline.com/${import.meta.env.VITE_MICROSOFT_TENANT_ID || 'common'}`,
    redirectUri: import.meta.env.VITE_MICROSOFT_REDIRECT_URI || window.location.origin,
  },
  cache: {
    cacheLocation: 'sessionStorage', // Usa "localStorage" o "sessionStorage"
    storeAuthStateInCookie: false, // Cambia a true si tienes problemas con IE11 o Edge
  },
};

// Scopes para solicitar permisos de Microsoft Graph API
export const loginRequest: PopupRequest = {
  scopes: ['User.Read'],
};

// Scopes adicionales para el token de acceso
export const graphConfig = {
  graphMeEndpoint: 'https://graph.microsoft.com/v1.0/me',
  graphMailEndpoint: 'https://graph.microsoft.com/v1.0/me/messages',
};
