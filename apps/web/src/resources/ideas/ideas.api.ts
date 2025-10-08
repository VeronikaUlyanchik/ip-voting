import { useQuery } from '@tanstack/react-query';
import { IdeaWithVotes } from 'app-types';

import { apiService } from '../services/api.service';

const BASE_URL = 'ideas';

export type GetIdeasReturnType = { data: IdeaWithVotes[]; page: number; totalPages: number };

export const useGetIdeas = (params: { page: number }) =>
  useQuery<GetIdeasReturnType, { params: { page: number } }>({
    queryFn: () => apiService.get(BASE_URL, undefined, params),
    queryKey: ['ideas', params.page],
  });
