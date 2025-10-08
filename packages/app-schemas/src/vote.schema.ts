import z from "zod";

export const voteSchema = z.object({
  id: z.string(),
  ip: z.string(),
  ideaId: z.string(),
  createdAt: z.date(),
});