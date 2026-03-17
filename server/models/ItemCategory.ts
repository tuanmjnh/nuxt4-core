import mongoose from 'mongoose'
import { LocalizedString, ChangeDataSchema, SeoDataSchema, TagSchema } from './Schemas'
import { toNormalize, toSlug, calculateLocalizedPath } from '../../shared/utils/helper'
import { configService } from '../services/config.service'

export interface IItemCategoryDocument extends Omit<Models.ItemCategory, '_id' | 'pid'>, mongoose.Document {
  pid?: Models.ItemCategory | mongoose.Types.ObjectId | string | null
  searchString?: string
}

const ItemCategorySchema = new mongoose.Schema<IItemCategoryDocument>({
  title: LocalizedString,
  slug: LocalizedString,
  fullPath: LocalizedString,
  tenantId: { type: String, default: 'default' },
  pid: { type: mongoose.Schema.Types.ObjectId, ref: 'item_categories', default: null },
  ancestors: [{ _id: mongoose.Schema.Types.ObjectId, title: String, slug: String }],
  image: { type: Object, default: null },
  banner: { type: Object, default: null },
  thumbnail: { type: Object, default: null },
  gallery: [{ type: Object, default: null }],
  displayOrder: { type: Number, default: 0 },
  attributes: [{
    _id: false,
    k: String,
    v: String,
    g: String
  }],
  tags: [TagSchema],
  description: LocalizedString,

  // SEO
  seo: SeoDataSchema,
  sort: { type: Number, default: 0 },
  isDeleted: { type: Boolean, default: false },
  history: { type: [ChangeDataSchema], default: [] },
  createdAt: { type: Number },
  updatedAt: { type: Number },
  deletedAt: { type: Number, default: null },
  searchString: { type: String }
}, { timestamps: { currentTime: () => Date.now() } })

// Auto-generate slug from name if not provided
ItemCategorySchema.pre('save', async function () {
  const category = this as any

  if (category.title) {
    if (!category.slug) category.slug = {}

    const titleObj = category.title instanceof Map ? Object.fromEntries(category.title) : category.title
    const slugObj = category.slug instanceof Map ? Object.fromEntries(category.slug) : (category.slug || {})

    // First ensure existing slugs are valid slugs
    for (const lang of Object.keys(slugObj)) {
      const val = slugObj[lang]
      if (val) {
        const slugVal = toSlug(val as string)
        if (category.slug instanceof Map) category.slug.set(lang, slugVal)
        else category.slug[lang] = slugVal
        slugObj[lang] = slugVal
      }
    }

    // Then generate slugs from title for missing ones
    for (const [lang, text] of Object.entries(titleObj)) {
      if (text && !slugObj[lang]) {
        const slugVal = toSlug(text as string)
        if (category.slug instanceof Map) category.slug.set(lang, slugVal)
        else category.slug[lang] = slugVal
        slugObj[lang] = slugVal
      }
    }

    // Build searchString
    const searchParts: string[] = []
    Object.values(titleObj).forEach(val => {
      if (typeof val === 'string') searchParts.push(val)
    })
    Object.values(slugObj).forEach(val => {
      if (typeof val === 'string') searchParts.push(val)
    })

    if (searchParts.length > 0) {
      category.searchString = toNormalize(searchParts.join(' '))
    }
  }

  // Generate fullPath
  const urlMode = configService.get('url_mode', 'category') as UrlMode
  const slugObj = category.slug instanceof Map ? Object.fromEntries(category.slug) : (category.slug || {})
  const fullPathObj: Record<string, string> = {}

  let parent: any = null
  if (category.pid && urlMode === 'category') {
    parent = await mongoose.models['item_categories']?.findById(category.pid).lean()
  }

  for (const lang of Object.keys(slugObj)) {
    fullPathObj[lang] = calculateLocalizedPath({
      slug: slugObj[lang],
      type: 'product-category', // Example type for item categories
      urlMode,
      parentPath: parent?.fullPath?.[lang]
    })
  }

  if (category.fullPath instanceof Map) {
    for (const [lang, val] of Object.entries(fullPathObj)) {
      category.fullPath.set(lang, val)
    }
  } else {
    category.fullPath = fullPathObj
  }
})

// Indexes
ItemCategorySchema.index({ pid: 1 })
ItemCategorySchema.index({ 'slug.$**': 1 })
ItemCategorySchema.index({ tenantId: 1, 'fullPath.$**': 1 }, { unique: true })
ItemCategorySchema.index({ displayOrder: 1 })
ItemCategorySchema.index({ searchString: 'text' })

export const ItemCategory = mongoose.models.item_categories || mongoose.model<IItemCategoryDocument>('item_categories', ItemCategorySchema)
