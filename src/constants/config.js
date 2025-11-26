// API Configuration
// Update this value based on your environment
// For Android emulator: http://10.0.2.2:3000
// For iOS simulator: http://localhost:3000
// For physical device: http://YOUR_COMPUTER_IP:3000
// For production: https://your-api-domain.com

export const API_BASE_URL = __DEV__ 
  ? 'http://10.83.160.65:3000'  // Development
  : 'https://your-api-domain.com';  // Production - Update this!

// Storage Keys
export const STORAGE_KEYS = {
  USER_TOKEN: 'userToken',
  USER_DATA: 'userData',
  USER_ROLE: 'userRole',
};

// User Roles
export const USER_ROLES = {
  ADMINISTRATOR: 'ADMINISTRATOR',
  TEACHER: 'TEACHER',
  STUDENT: 'STUDENT',
};

