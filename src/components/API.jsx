import axios from 'axios';

export const API = async (url, requestBody = {}, token = null, type = null) => {

    try {
        const headers = {
            'Content-Type': type ? type : 'application/x-www-form-urlencoded',
        };

        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await axios.post(url, requestBody, { headers });
        return response.data;
    } catch (error) {
        // logError(error);
        // if (error.response && error.response.status === 401) {
        //     localStorage.removeItem('token');
        //     localStorage.clear();
        //     window.location.href = '/';
        // }
        console.error('Error verifying email:', error);
        throw error;
    }
};

