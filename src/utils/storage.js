import * as SecureStore from 'expo-secure-store';
import { STORAGE_KEYS } from '../constants/config';

export const storage = {
  // User Token
  async getToken() {
    return await SecureStore.getItemAsync(STORAGE_KEYS.USER_TOKEN);
  },

  async setToken(token) {
    return await SecureStore.setItemAsync(STORAGE_KEYS.USER_TOKEN, token);
  },

  async removeToken() {
    return await SecureStore.deleteItemAsync(STORAGE_KEYS.USER_TOKEN);
  },

  // User Data
  async getUserData() {
    const data = await SecureStore.getItemAsync(STORAGE_KEYS.USER_DATA);
    return data ? JSON.parse(data) : null;
  },

  async setUserData(userData) {
    return await SecureStore.setItemAsync(
      STORAGE_KEYS.USER_DATA,
      JSON.stringify(userData)
    );
  },

  async removeUserData() {
    return await SecureStore.deleteItemAsync(STORAGE_KEYS.USER_DATA);
  },

  // User Role
  async getUserRole() {
    return await SecureStore.getItemAsync(STORAGE_KEYS.USER_ROLE);
  },

  async setUserRole(role) {
    return await SecureStore.setItemAsync(STORAGE_KEYS.USER_ROLE, role);
  },

  async removeUserRole() {
    return await SecureStore.deleteItemAsync(STORAGE_KEYS.USER_ROLE);
  },

  // Clear all user data
  async clearAll() {
    await this.removeToken();
    await this.removeUserData();
    await this.removeUserRole();
  },
};

