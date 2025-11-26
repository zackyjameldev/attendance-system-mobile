import { API_BASE_URL } from '../constants/config';
import { storage } from './storage';

// Helper function to make API requests
async function apiRequest(endpoint, options = {}) {
  const token = await storage.getToken();
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const url = `${API_BASE_URL}${endpoint}`;
  
  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    // Handle non-JSON responses
    const contentType = response.headers.get('content-type');
    let data;
    
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      throw new Error(text || 'Request failed');
    }

    if (!response.ok) {
      throw new Error(data.error || `Request failed with status ${response.status}`);
    }

    return { data, response };
  } catch (error) {
    // Network errors
    if (error.message === 'Network request failed' || error.message === 'Failed to fetch') {
      throw new Error('Network error. Please check your connection and API URL.');
    }
    throw error;
  }
}

// Auth API
export const authAPI = {
  async login(email, password) {
    const { data } = await apiRequest('/api/auth/mobile-login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    return data;
  },
};

// Teacher API
export const teacherAPI = {
  async getAttendances() {
    const { data } = await apiRequest('/api/teacher/attendances');
    return data;
  },

  async getAttendanceDetails(attendanceId) {
    const { data } = await apiRequest(`/api/teacher/attendances/${attendanceId}`);
    return data;
  },

  // async markAttendance(attendanceId, studentId, isPresent, date = null) {
  //   const { data } = await apiRequest(
  //     `/api/teacher/attendances/${attendanceId}/mark`,
  //     {
  //       method: 'POST',
  //       body: JSON.stringify({
  //         studentId,
  //         isPresent,
  //         date,
  //       }),
  //     }
  //   );
  //   return data;
  // },

  async markAttendance(attendanceId, studentId, isPresent, date = null) {
  const body = { studentId, isPresent };
  if (date !== null) {
    body.date = date;
  }
  
  const { data } = await apiRequest(
    `/api/teacher/attendances/${attendanceId}/mark`,
    {
      method: 'POST',
      body: JSON.stringify(body),
    }
  );
  return data;
},
};

// Student API
export const studentAPI = {
  async getAttendance() {
    const { data } = await apiRequest('/api/student/attendance');
    return data;
  },
};

