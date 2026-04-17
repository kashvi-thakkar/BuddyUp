import axios from 'axios';
import { Platform } from 'react-native';

// Determine API URL based on platform, with env override for flexibility
let API_BASE_URL;

const envBaseUrl =
  typeof process !== 'undefined'
    ? process.env.EXPO_PUBLIC_API_URL || process.env.REACT_APP_API_URL
    : undefined;

if (envBaseUrl) {
  API_BASE_URL = envBaseUrl;
} else if (Platform.OS === 'web') {
  // Web/Expo web – assume backend on same machine, port 3000
  API_BASE_URL = 'http://localhost:3000/api';
} else if (Platform.OS === 'android') {
  // Android Emulator - use special IP to reach host machine
  API_BASE_URL = 'http://10.0.2.2:3000/api';
} else if (Platform.OS === 'ios') {
  // iOS Simulator
  API_BASE_URL = 'http://localhost:3000/api';
} else {
  // Default fallback
  API_BASE_URL = 'http://localhost:3000/api';
}

console.log('🌐 API Base URL:', API_BASE_URL);
console.log('📱 Platform:', Platform.OS);

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

// Add error interceptor
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response) {
      // Server responded with error status
      console.error('API Error:', error.response.status, error.response.data);
    } else if (error.request) {
      // Request made but no response
      console.error('No response from server:', error.request);
    } else {
      // Request setup error
      console.error('Error setting up request:', error.message);
    }
    throw error;
  }
);

// ==================== USER SERVICES ====================

export const userServices = {
  // Get all users
  getAllUsers: async () => {
    try {
      const response = await api.get('/users');
      return response.data;
    } catch (error) {
      console.error('Error fetching users:', error.message);
      throw new Error('Failed to fetch users. ' + (error.response?.data?.error || error.message));
    }
  },

  // Get single user
  getUserById: async (userId) => {
    try {
      const response = await api.get(`/users/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching user:', error.message);
      throw new Error('Failed to fetch user. ' + (error.response?.data?.error || error.message));
    }
  },

  // Register/Create user
  registerUser: async (username, email, password) => {
    try {
      const response = await api.post('/users', {
        username,
        email,
        password,
      });
      return response.data;
    } catch (error) {
      console.error('Error registering user:', error.message);
      throw new Error(error.response?.data?.error || 'Failed to register user');
    }
  },

  // Update user
  updateUser: async (userId, username, email) => {
    try {
      const response = await api.put(`/users/${userId}`, {
        username,
        email,
      });
      return response.data;
    } catch (error) {
      console.error('Error updating user:', error.message);
      throw new Error('Failed to update user. ' + (error.response?.data?.error || error.message));
    }
  },
};

// ==================== PROJECT SERVICES ====================

export const projectServices = {
  // Get all projects
  getAllProjects: async () => {
    try {
      const response = await api.get('/projects');
      return response.data;
    } catch (error) {
      console.error('Error fetching projects:', error.message);
      throw new Error('Failed to fetch projects. ' + (error.response?.data?.error || error.message));
    }
  },

  // Get user's projects
  getUserProjects: async (userId) => {
    try {
      const response = await api.get(`/users/${userId}/projects`);
      return response.data;
    } catch (error) {
      console.error('Error fetching user projects:', error.message);
      throw new Error('Failed to fetch projects. ' + (error.response?.data?.error || error.message));
    }
  },

  // Create project
  createProject: async (title, description, userId) => {
    try {
      const response = await api.post('/projects', {
        title,
        description,
        userId,
      });
      return response.data;
    } catch (error) {
      console.error('Error creating project:', error.message);
      throw new Error('Failed to create project. ' + (error.response?.data?.error || error.message));
    }
  },
};

// ==================== POST SERVICES ====================

export const postServices = {
  // Get all posts
  getAllPosts: async () => {
    try {
      const response = await api.get('/posts');
      return response.data;
    } catch (error) {
      console.error('Error fetching posts:', error.message);
      throw new Error('Failed to fetch posts. ' + (error.response?.data?.error || error.message));
    }
  },

  // Get user's posts
  getUserPosts: async (userId) => {
    try {
      const response = await api.get(`/users/${userId}/posts`);
      return response.data;
    } catch (error) {
      console.error('Error fetching user posts:', error.message);
      throw new Error('Failed to fetch posts. ' + (error.response?.data?.error || error.message));
    }
  },

  // Create post
  createPost: async (content, userId) => {
    try {
      const response = await api.post('/posts', {
        content,
        userId,
      });
      return response.data;
    } catch (error) {
      console.error('Error creating post:', error.message);
      throw new Error('Failed to create post. ' + (error.response?.data?.error || error.message));
    }
  },
};

// ==================== HEALTH CHECK ====================

export const healthCheck = async () => {
  try {
    const response = await api.get('/health');
    console.log('✅ Backend is reachable:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ Backend is NOT reachable:', error.message);
    throw new Error(`Cannot connect to backend at ${API_BASE_URL}. Make sure the backend server is running.`);
  }
};

// Test connectivity on app load
export const testConnection = async () => {
  try {
    await healthCheck();
    return true;
  } catch (error) {
    console.error('Connection test failed:', error.message);
    return false;
  }
};
