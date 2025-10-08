'use client';

import { useState } from 'react';

import Pagination from '@/app/components/Pagination';
import { ideasApi } from '@/resources/ideas';

import IdeaCard from '../IdeaCard';

const IdeasList = () => {
  const [page, setPage] = useState(1);

  const { data: ideas, isFetching } = ideasApi.useGetIdeas({ page });

  const isEmpty = !isFetching && (!ideas?.data || ideas.data.length === 0);

  return (
    <div>
      {isFetching ? (
        <div className="text-gray-500">Loading...</div>
      ) : isEmpty ? (
        <div className="text-gray-500">No ideas yet.</div>
      ) : (
        <div className="flex flex-wrap gap-3">
          {ideas?.data.map((idea) => (
            <IdeaCard key={idea.id} idea={idea} />
          ))}
        </div>
      )}

      {ideas?.totalPages && ideas.totalPages > 1 && (
        <Pagination setPage={setPage} page={page} totalPages={ideas?.totalPages} />
      )}
    </div>
  );
};

export default IdeasList;
