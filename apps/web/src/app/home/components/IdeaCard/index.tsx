import { IdeaWithVotes } from 'app-types';

import { votesApi } from '@/resources/votes';

type IdeaCardProps = {
  idea: IdeaWithVotes;
};

const IdeaCard = ({ idea }: IdeaCardProps) => {
  const { mutate: vote, isPending } = votesApi.useCreateVote();

  const handleCreateVote = () => {
    vote(
      { ideaId: idea.id },
      {
        onSuccess: () => {
          window.alert('You vote for the idea');
        },
        onError: (err) => {
          window.alert(err);
        },
      },
    );
  };

  return (
    <div className="max-w-sm w-full bg-white shadow-md rounded-2xl p-6 flex flex-col justify-between">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">{idea.title}</h2>

      <h3 className="text-l font-semibold text-gray-800 mb-2">{idea.content}</h3>

      <div className="flex items-center justify-between h-6">
        <span className="text-gray-600 font-medium">{idea.votes.length} votes</span>

        {!idea.isVoted && (
          <button
            onClick={handleCreateVote}
            disabled={isPending}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-1 px-4 rounded-lg transition-colors"
          >
            Vote
          </button>
        )}
      </div>
    </div>
  );
};

export default IdeaCard;
