import { authorize, revoke } from 'react-native-app-auth';
import { jwtDecode } from 'jwt-decode';
import { toastAlert } from './utility';
import { setLoading } from '../slices/authSlice';

// Google OAuth Configuration
export const googleConfig = {
  issuer: 'https://accounts.google.com',
  // Use the provided WEB client ID
  clientId: '563755085859-pqmc7nrbdcrge3f5a5d695ufbketc8ra.apps.googleusercontent.com',
  // Must match Android intent-filter: scheme=com.googleusercontent.apps.<clientIdWithoutDomain>
  // and host/path: oauth2redirect/google
  redirectUrl: 'com.googleusercontent.apps.563755085859-pqmc7nrbdcrge3f5a5d695ufbketc8ra:/oauth2redirect/google',
  scopes: ['openid', 'profile', 'email'],
  additionalParameters: {},
  serviceConfiguration: {
    authorizationEndpoint: 'https://accounts.google.com/o/oauth2/auth',
    tokenEndpoint: 'https://oauth2.googleapis.com/token',
    revocationEndpoint: 'https://oauth2.googleapis.com/revoke',
  },
};

/**
 * Handle Google Sign-In
 * @param {Function} onSuccess - Callback function when sign-in is successful
 * @param {Function} onError - Callback function when sign-in fails
 * @param {Function} dispatch - Redux dispatch function
 */
export const handleGoogleSignIn = async (onSuccess, onError, dispatch) => {
  try {
    dispatch(setLoading(true));
    
    const result = await authorize(googleConfig);
    
    // Decode the ID token to get user information
    const decoded = jwtDecode(result.idToken);
    
    const userData = {
      id: decoded.sub,
      name: decoded.name,
      email: decoded.email,
      picture: decoded.picture,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
      idToken: result.idToken,
    };

    console.log('Google Sign-In Success:', userData);
    
    if (onSuccess) {
      onSuccess(userData);
    }
    
  } catch (error) {
    console.error('Google Sign-In Error:', error);
    
    let errorMessage = 'Google Sign-In failed. Please try again.';
    
    // Handle specific error types
    if (error.message) {
      if (error.message.includes('User cancelled flow')) {
        errorMessage = 'Google Sign-In was cancelled';
      } else if (error.message.includes('Network error') || error.message.includes('Network request failed')) {
        errorMessage = 'Network error. Please check your internet connection.';
      } else if (error.message.includes('Invalid client') || error.message.includes('invalid_client')) {
        errorMessage = 'Google Sign-In configuration error. Please contact support.';
      } else if (error.message.includes('access_denied')) {
        errorMessage = 'Access denied. Please try again.';
      } else if (error.message.includes('invalid_grant')) {
        errorMessage = 'Invalid grant. Please try again.';
      }
    }
    
    toastAlert.showToastError(errorMessage);
    
    if (onError) {
      onError(error);
    }
    
  } finally {
    dispatch(setLoading(false));
  }
};

/**
 * Revoke Google access token
 * @param {string} accessToken - The access token to revoke
 */
export const revokeGoogleAccess = async (accessToken) => {
  try {
    await revoke(googleConfig, {
      tokenToRevoke: accessToken,
      sendClientId: true,
    });
    console.log('Google access revoked successfully');
  } catch (error) {
    console.error('Error revoking Google access:', error);
  }
};

/**
 * Validate Google configuration
 * @returns {boolean} - True if configuration is valid
 */
export const validateGoogleConfig = () => {
  const requiredFields = ['issuer', 'clientId', 'redirectUrl'];
  
  for (const field of requiredFields) {
    if (!googleConfig[field]) {
      console.error(`Missing required Google config field: ${field}`);
      return false;
    }
  }
  
  return true;
};
