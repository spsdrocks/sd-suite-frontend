import { z } from "zod";


export const userResponseSchema = z.object({
    id: z.int(),
    email: z.string(),
});


export type UserResponse = z.infer<typeof userResponseSchema>;
