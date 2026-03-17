import { z } from 'zod'

export const createConnectSchema = (t: any) => z.object({
  title: z.string().min(1, t('error.required')),
  key: z.string().min(1, t('error.required')),
  clientID: z.string().optional(),
  credentials: z.object({
    clientSecret: z.string().optional(),
    apiKey: z.string().optional(),
    secretKey: z.string().optional()
  }).default({}),
  authUri: z.string().optional(),
  redirectUris: z.array(z.string()).default([]),
  profile: z.any().optional(),
  config: z.any().optional(),
  sort: z.coerce.number().default(0)
})

export type ConnectInput = z.infer<ReturnType<typeof createConnectSchema>>
