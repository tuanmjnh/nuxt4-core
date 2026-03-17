import { z } from 'zod'
import { LocalizedStringSchema, createRequiredLocalizedStringSchema } from './common'

export const createSystemDataSchema = (t: any) => z.object({
  title: createRequiredLocalizedStringSchema(t, 200),
  code: z.string().min(1, t('error.required')).max(50, t('error.max_chars', { max: 50 })),
  type: z.string().min(1, t('error.required')).max(50, t('error.max_chars', { max: 50 })),
  group: z.string().max(50, t('error.max_chars', { max: 50 })).default('general'),
  description: LocalizedStringSchema.optional(),
  meta: z.any().optional(),
  img: z.any().optional(),
  sort: z.coerce.number().default(0),
  isDeleted: z.boolean().default(false)
})

export type SystemDataInput = z.infer<ReturnType<typeof createSystemDataSchema>>
