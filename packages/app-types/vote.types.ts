import { z } from 'zod';

import { voteSchema } from 'app-schemas';

export type Vote = z.infer<typeof voteSchema>;