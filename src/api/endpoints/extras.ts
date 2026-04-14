import axios, { AxiosInstance } from 'axios';

export const pokeAPI: AxiosInstance = axios.create({
  baseURL: 'https://pokeapi.co/api/v2',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const dogAPI: AxiosInstance = axios.create({
  baseURL: 'https://dog.ceo/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});