import api from './api';

export const authService = {
    // Register a new user
    register: async (userData) => {
        const formData = new FormData();
        formData.append('username', userData.username);
        formData.append('email', userData.email);
        formData.append('password', userData.password);
        formData.append('password2', userData.password2);

        if (userData.first_name) formData.append('first_name', userData.first_name);
        if (userData.last_name) formData.append('last_name', userData.last_name);
        if (userData.bio) formData.append('bio', userData.bio);
        if (userData.profile_pic) formData.append('profile_pic', userData.profile_pic);

        const response = await api.post('/auth/register/', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });

        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));
        }

        return response.data;
    },

    // Login user
    login: async (username, password) => {
        const response = await api.post('/auth/login/', { username, password });

        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));
        }

        return response.data;
    },

    // Logout user
    logout: async () => {
        try {
            await api.post('/auth/logout/');
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        }
    },

    // Get current user
    getCurrentUser: async () => {
        const response = await api.get('/auth/user/');
        localStorage.setItem('user', JSON.stringify(response.data));
        return response.data;
    },

    // Check if user is authenticated
    isAuthenticated: () => {
        return !!localStorage.getItem('token');
    },

    // Get stored user data
    getStoredUser: () => {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },
};

export default authService;
