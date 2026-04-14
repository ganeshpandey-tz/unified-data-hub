import { coinGeckoAPI } from '../axios.instance';
import { Cryptocurrency } from '../../types/crypto.types';

export const cryptoAPI = {
  getCryptoMarkets: async (perPage: number = 50): Promise<Cryptocurrency[]> => {
    const response = await coinGeckoAPI.get(
      `/coins/markets?vs_currency=usd&per_page=${perPage}&order=market_cap_desc`
    );
    return response.data;
  },
};
