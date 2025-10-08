import { z } from 'zod';

import { ideaSchema } from 'app-schemas';
import { Vote } from './vote.types';

export type Idea = z.infer<typeof ideaSchema>;
export type IdeaWithVotes = Idea & { votes: Vote[], isVoted: boolean };