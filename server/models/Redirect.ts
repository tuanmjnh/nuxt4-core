import mongoose from 'mongoose'

const RedirectSchema = new mongoose.Schema({
  tenantId: { type: String, default: 'default' },
  oldPath: { type: String, required: true },
  newPath: { type: String, required: true },
  statusCode: { type: Number, default: 301 },
  isDeleted: { type: Boolean, default: false },
  createdAt: { type: Number, default: () => Date.now() },
  updatedAt: { type: Number, default: () => Date.now() }
}, { timestamps: { currentTime: () => Date.now() } })

RedirectSchema.index({ tenantId: 1, oldPath: 1 }, { unique: true })

export const Redirect = mongoose.models.redirects || mongoose.model('redirects', RedirectSchema)
