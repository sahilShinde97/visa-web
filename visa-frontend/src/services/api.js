import axios from 'axios';

const API_URL = "http://localhost:5000/api";

export const getCountries = () => axios.get(`${API_URL}/countries`);
export const getVisas = (countryId) => axios.get(`${API_URL}/visas?countryId=${countryId}`);
export const submitApplication = (data) => axios.post(`${API_URL}/applications`, data);
