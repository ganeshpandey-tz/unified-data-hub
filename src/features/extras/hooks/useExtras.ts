import { useQuery } from '@tanstack/react-query';
import { pokeAPI, dogAPI } from '../../../api/endpoints/extras';
import { Pokemon, PokemonListResponse, DogImage } from '../../../types/extras.types';
import { dummyJSONAPI } from '../../../api/axios.instance';
import { ProductsResponse } from '../../../types/extras.types';

export const usePokemonList = (limit: number = 50) => {
  return useQuery<PokemonListResponse, Error>({
    queryKey: ['pokemon-list', limit],
    queryFn: async () => {
      const response = await pokeAPI.get(`/pokemon?limit=${limit}`);
      return response.data;
    },
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const usePokemon = (nameOrId: string | number) => {
  return useQuery<Pokemon, Error>({
    queryKey: ['pokemon', nameOrId],
    queryFn: async () => {
      const response = await pokeAPI.get(`/pokemon/${nameOrId}`);
      return response.data;
    },
    enabled: !!nameOrId,
    staleTime: 10 * 60 * 1000,
  });
};

export const useDogImage = () => {
  return useQuery<DogImage, Error>({
    queryKey: ['dog-image'], // Static key
    queryFn: async () => {
      const response = await dogAPI.get('/breeds/image/random');
      return response.data;
    },
    staleTime: Infinity, // Never auto-refetch, only on manual refetch
    gcTime: 0, // Don't cache
  });
};

export const useProducts = (limit: number = 30) => {
  return useQuery<ProductsResponse, Error>({
    queryKey: ['products', limit],
    queryFn: async () => {
      const response = await dummyJSONAPI.get(`/products?limit=${limit}`);
      return response.data;
    },
    staleTime: 5 * 60 * 1000,
  });
};