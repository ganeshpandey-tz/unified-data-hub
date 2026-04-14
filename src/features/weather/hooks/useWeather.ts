import { useQuery } from '@tanstack/react-query';
import { weatherAPIEndpoints } from '../../../api/endpoints/weather';

export const useWeather = (latitude: number, longitude: number) => {
  return useQuery({
    queryKey: ['weather', latitude, longitude],
    queryFn: () => weatherAPIEndpoints.getWeather(latitude, longitude),
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchInterval: 10 * 60 * 1000, // Auto-refresh every 10 minutes
  });
};
