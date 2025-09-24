import config from '../constants.js';

const apiService = {
  authToken: null,

  setAuthToken(token) {
    this.authToken = token;
  },

  async request(endpoint, options = {}) {
    const url = `${config.API_BASE_URL}/${config.APP_ID}${endpoint}`;
    const headers = {
      'Accept': 'application/json',
      ...options.headers,
    };

    if (this.authToken) {
      headers['Authorization'] = `Bearer ${this.authToken}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: response.statusText }));
        console.error('API Error:', errorData);
        throw new Error(errorData.message || `HTTP ${response.status}`);
      }

      if (response.status === 204) return null;
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  },

  get(endpoint) {
    return this.request(endpoint);
  },

  post(endpoint, data) {
    const headers = { 'Content-Type': 'application/json' };
    return this.request(endpoint, { method: 'POST', body: JSON.stringify(data), headers });
  },
  
  postFormData(endpoint, formData) {
    return this.request(endpoint, { method: 'POST', body: formData }); // Content-Type is set by browser for FormData
  },

  put(endpoint, data) {
     const headers = { 'Content-Type': 'application/json' };
    return this.request(endpoint, { method: 'PUT', body: JSON.stringify(data), headers });
  },

  delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  },
};

export default apiService;
