import { useQuery } from '@tanstack/react-query';
import { cryptoAPI } from '../../../api/endpoints/crypto';

export const useCrypto = (perPage: number = 50) => {
  return useQuery({
    queryKey: ['crypto', perPage],
    queryFn: () => cryptoAPI.getCryptoMarkets(perPage),
    staleTime: 2 * 60 * 1000, // 2 minutes
    refetchInterval: 5 * 60 * 1000, // Auto-refresh every 5 minutes
  });
};
