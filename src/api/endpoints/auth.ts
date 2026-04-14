import { dummyJSONAPI } from '../axios.instance';
import { LoginCredentials, AuthUser } from '../../types/auth.types';

export const authAPI = {
  login: async (credentials: LoginCredentials): Promise<AuthUser> => {
    console.log('Attempting login with:', credentials);
    try {
      const response = await dummyJSONAPI.post('/auth/login', credentials);
      console.log('Login response:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('Login error:', error.response?.data || error.message);
      throw error;
    }
  },
};
