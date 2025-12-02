import { useMsal } from '@azure/msal-react';
import { loginRequest } from '../config/msalConfig';

export const useMicrosoftAuth = () => {
  const { instance, accounts } = useMsal();

  const login = async () => {
    try {
      const response = await instance.loginPopup(loginRequest);
      console.log('Login exitoso:', response);
      return response;
    } catch (error) {
      console.error('Error en el login:', error);
      throw error;
    }
  };

  const logout = () => {
    instance.logoutPopup({
      postLogoutRedirectUri: '/',
      mainWindowRedirectUri: '/',
    });
  };

  const getAccessToken = async () => {
    const account = accounts[0];
    if (!account) {
      throw new Error('No hay usuario autenticado');
    }

    try {
      const response = await instance.acquireTokenSilent({
        ...loginRequest,
        account,
      });
      return response.accessToken;
    } catch (error) {
      console.error('Error obteniendo token:', error);
      // Si falla el silent, intentar con popup
      const response = await instance.acquireTokenPopup(loginRequest);
      return response.accessToken;
    }
  };

  return {
    login,
    logout,
    getAccessToken,
    isAuthenticated: accounts.length > 0,
    account: accounts[0] || null,
  };
};
