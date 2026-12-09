import z from 'zod'

export const ForumSchema = z.object({
    username: z.string().trim().min(2, "Enter atleast 2 characters").regex(/^\p{L}+$/u, "Use letters only."),
    phoneNumber: z.string().regex(/^\d{8}$/, "Enter exactly 8 digits.")
})

export type ForumType = {
    username: string
    phoneNumber: string
}

