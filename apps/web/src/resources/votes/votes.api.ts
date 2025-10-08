import { useMutation } from '@tanstack/react-query';
import { Vote } from 'app-types';

import { queryClient } from '../query-client';
import { apiService } from '../services/api.service';

const BASE_URL = 'voting';

export const useCreateVote = () =>
  useMutation<Vote, undefined, { ideaId: string }>({
    mutationFn: (params: { ideaId: string }) => apiService.post(`${BASE_URL}/${params.ideaId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ideas'] });
    },
  });
