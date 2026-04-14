import { weatherAPI } from '../axios.instance';
import { WeatherData } from '../../types/weather.types';

export const weatherAPIEndpoints = {
  getWeather: async (latitude: number, longitude: number): Promise<WeatherData> => {
    const response = await weatherAPI.get(
      `/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );
    return response.data;
  },
};
