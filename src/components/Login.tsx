import { useState } from 'react';
import { useMicrosoftAuth } from '../hooks/useMicrosoftAuth';
import './Login.css';

export const Login = () => {
  const { login, logout, isAuthenticated, account } = useMicrosoftAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    setIsLoading(true);
    try {
      await login();
    } catch (error) {
      console.error('Error al iniciar sesión:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="login-container">
      <div className="background-animation">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
      </div>

      <div className="login-card">
        <div className="login-header">
          <div className="logo-container">
            <svg className="logo" width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="60" height="60" rx="12" fill="url(#gradient)"/>
              <path d="M20 25L30 32L40 25M20 25V35C20 36.1046 20.8954 37 22 37H38C39.1046 37 40 36.1046 40 35V25M20 25L28.5 19C29.4 18.4 30.6 18.4 31.5 19L40 25" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <defs>
                <linearGradient id="gradient" x1="0" y1="0" x2="60" y2="60" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#667eea"/>
                  <stop offset="1" stopColor="#764ba2"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <h1>Email Security</h1>
          <p className="subtitle">Gestión segura de correos electrónicos</p>
        </div>
        
        {!isAuthenticated ? (
          <div className="login-content">
            <div className="feature-list">
              <div className="feature">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M16.667 9.167v-2.5c0-2.76-2.24-5-5-5h-3.334c-2.76 0-5 2.24-5 5v3.333c0 2.76 2.24 5 5 5h1.667" stroke="#667eea" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M15 14.167L17.5 16.667L15 19.167" stroke="#667eea" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Acceso seguro con Microsoft</span>
              </div>
              <div className="feature">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M8.333 10.833l1.667 1.667 4.167-4.167M10 1.667c-4.602 0-8.333 3.73-8.333 8.333s3.73 8.333 8.333 8.333 8.333-3.73 8.333-8.333-3.73-8.333-8.333-8.333z" stroke="#667eea" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Protección de datos garantizada</span>
              </div>
              <div className="feature">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 11.667a1.667 1.667 0 100-3.334 1.667 1.667 0 000 3.334z" stroke="#667eea" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M10 1.667v1.666M10 16.667v1.666M4.107 4.107l1.178 1.179M14.715 14.715l1.178 1.178M1.667 10h1.666M16.667 10h1.666M4.107 15.893l1.178-1.178M14.715 5.285l1.178-1.178" stroke="#667eea" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Interfaz intuitiva y rápida</span>
              </div>
            </div>

            <button 
              className={`login-button ${isLoading ? 'loading' : ''}`} 
              onClick={handleLogin}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="spinner"></div>
                  <span>Conectando...</span>
                </>
              ) : (
                <>
                  <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="1" y="1" width="9" height="9" fill="#F25022"/>
                    <rect x="11" y="1" width="9" height="9" fill="#7FBA00"/>
                    <rect x="1" y="11" width="9" height="9" fill="#00A4EF"/>
                    <rect x="11" y="11" width="9" height="9" fill="#FFB900"/>
                  </svg>
                  <span>Iniciar sesión con Microsoft</span>
                </>
              )}
            </button>

            <p className="terms">
              Al iniciar sesión, aceptas nuestros términos de servicio y política de privacidad
            </p>
          </div>
        ) : (
          <div className="user-info">
            <div className="avatar">
              {account?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <h2>¡Bienvenido de nuevo!</h2>
            <p className="user-name">{account?.name || 'Usuario'}</p>
            <p className="user-email">{account?.username || ''}</p>
            
            <div className="user-actions">
              <button className="primary-button">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M3.333 5.833L10 10.833l6.667-5M3.333 5.833v8.334c0 .92.746 1.666 1.667 1.666h10c.92 0 1.667-.746 1.667-1.666V5.833m-13.334 0c0-.92.746-1.667 1.667-1.667h10c.92 0 1.667.746 1.667 1.667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Ver correos
              </button>
              <button className="logout-button" onClick={handleLogout}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M7.5 17.5h-2.5c-.92 0-1.667-.746-1.667-1.667V4.167c0-.92.746-1.667 1.667-1.667h2.5M13.333 14.167L17.5 10l-4.167-4.167M17.5 10h-10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Cerrar sesión
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="footer">
        <p>© 2024 Email Security. Todos los derechos reservados.</p>
      </div>
    </div>
  );
};
