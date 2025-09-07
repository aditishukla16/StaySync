import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const loginStudent = (data) => API.post('/auth/login', data);
export const signupStudent = (data) => API.post('/auth/signup', data);
export const getApplications = () => API.get('/applications');
export const submitApplication = (data) => API.post('/applications', data);
export const getHostels = () => API.get('/hostels');
