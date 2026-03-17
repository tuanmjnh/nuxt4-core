// server/services/config.service.ts
// Config service với in-memory cache — được dùng bởi jwt.ts và server middleware
import { SystemConfig } from '../models/SystemConfig'

let configCache: Record<string, any> | null = null

const defaultValues: Record<string, any> = {
  site_name: 'Nuxt4 App',
  site_icon: 'i-lucide-layout-dashboard',
  site_favicon: '/favicon.ico',
  site_description: '',
  site_footer_text: '',
  site_url: 'https://localhost:3000',
  api_url: '/api/v1',
  website_url: 'https://localhost:3001',
  maintenance_mode: false,
  public_registration: true,
  copyright: '',
  content_locales: ['vi', 'en'],
  content_locale: 'vi',
  finance_settings: {
    default_currency: 'VND', currency_display: 'symbol',
    thousand_separator: '.', decimal_separator: ',', decimal_digits: 0
  },
  date_settings: {
    date_format: 'dd/MM/yyyy', time_format: 'HH:mm',
    datetime_format: 'dd/MM/yyyy HH:mm', timezone: 'Asia/Ho_Chi_Minh',
    display_timezone: true, first_day_of_week: 1
  },
  split_string: '|;*;|',
  route_load_mode: 'static',
  pagination_type: 'cursor',
  enabled_modules: ['posts', 'pages', 'products', 'cart', 'contact'],
  url_mode: 'category',
  notification_enabled: false,
  notification_db_enabled: false,
  // Cloudinary
  cloudinary_cloud_name: process.env.CLOUDINARY_CLOUD_NAME || '',
  cloudinary_api_key: process.env.CLOUDINARY_API_KEY || '',
  cloudinary_api_secret: process.env.CLOUDINARY_API_SECRET || '',
  cloudinary_upload_preset: process.env.CLOUDINARY_UPLOAD_PRESET || 'ml_default',
  cloudinary_folder: process.env.CLOUDINARY_FOLDER || '',
  // VAPID
  vapid_public_key: process.env.VAPID_PUBLIC_KEY || '',
  vapid_private_key: process.env.VAPID_PRIVATE_KEY || '',
  vapid_subject: process.env.VAPID_SUBJECT || '',
  revalidate_secret: process.env.REVALIDATE_SECRET || ''
}

export const configService = {
  async load(force = false) {
    if (configCache && !force) return
    try {
      const configs = await SystemConfig.find().lean()
      const dbConfigs = configs.reduce((acc: any, curr: any) => {
        acc[curr.key] = curr.value
        return acc
      }, {} as Record<string, any>)
      configCache = { ...defaultValues, ...dbConfigs }
      console.log(`✅ Config loaded: ${Object.keys(configCache!).length} keys`)
    } catch (e) {
      console.error('❌ Failed to load config, using defaults:', e)
      configCache = { ...defaultValues }
    }
  },

  get(key: string, defaultValue: any = null) {
    const val = configCache ? (configCache[key] ?? defaultValues[key] ?? defaultValue) : (defaultValues[key] ?? defaultValue)
    return val
  },

  async set(key: string, value: any, options: any = {}) {
    const updated = await SystemConfig.findOneAndUpdate(
      { key },
      { key, value, ...options },
      { upsert: true, returnDocument: 'after' }
    ).lean()
    if (!configCache) await this.load()
    else configCache[key] = value
    return updated
  },

  async setMany(items: { key: string; value: any;[k: string]: any }[]) {
    if (!items?.length) return { success: true }
    const bulkOps = items.map(({ key, value, ...rest }) => ({
      updateOne: { filter: { key }, update: { $set: { key, value, ...rest } }, upsert: true }
    }))
    const result = await SystemConfig.bulkWrite(bulkOps)
    for (const item of items) {
      if (!configCache) await this.load()
      else configCache[item.key] = item.value
    }
    return result
  },

  async reload() { await this.load(true) },

  getAll() { return configCache || {} },

  async list() {
    const dbConfigs = await SystemConfig.find().lean()
    return dbConfigs.sort((a, b) => {
      if (a.group !== b.group) return a.group.localeCompare(b.group)
      return (a.sort || 0) - (b.sort || 0)
    })
  }
}
