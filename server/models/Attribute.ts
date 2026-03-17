import mongoose from 'mongoose'
import { ChangeDataSchema } from './Schemas'
import { toSlug } from '../../shared/utils/helper'

export interface IAttributeDocument extends Omit<Models.Attribute, '_id'>, mongoose.Document { }

const AttributeSchema = new mongoose.Schema<IAttributeDocument>({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, lowercase: true, trim: true },
  type: { type: String, required: true, index: true }, // enum: ['content', 'item'],
  values: [{ type: String, trim: true }],
  sort: { type: Number, default: 0 },
  history: { type: [ChangeDataSchema], default: [] },
  isDeleted: { type: Boolean, default: false },
  createdAt: { type: Number },
  updatedAt: { type: Number },
  deletedAt: { type: Number, default: null }
}, { timestamps: { currentTime: () => Date.now() } })

// Compound index for unique title per type
AttributeSchema.index({ title: 1, type: 1 }, { unique: true })
AttributeSchema.index({ slug: 1, type: 1 }, { unique: true })
AttributeSchema.index({ title: 'text', values: 'text' })
// Auto-generate slug from title if not provided
AttributeSchema.pre('validate', async function () {
  const doc = this as unknown as IAttributeDocument
  if (!doc.slug && doc.title) doc.slug = toSlug(doc.title)
})

export const Attribute: mongoose.Model<IAttributeDocument> =
  mongoose.models.attributes || mongoose.model<IAttributeDocument>('attributes', AttributeSchema)
