import mongoose from 'mongoose'
import {
  ORDER_STATUSES_ENUM,
  PAYMENT_STATUSES_ENUM,
  PAYMENT_METHODS_ENUM,
  TRANSACTION_SOURCES_ENUM,
  ChangeDataSchema
} from './Schemas'

export interface IOrderDocument extends Omit<Models.Order, '_id'>, mongoose.Document {
  code: string
  channel: 'admin' | 'portal' | 'pos'
  paidAmount?: number
}

const OrderSchema = new mongoose.Schema<IOrderDocument>({
  code: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true
  },
  // Identification
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'customers', required: false }, // The Customer (Receiver/Payer) - Optional for POS/Guest sales
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'users' }, // Operator/Creator (Staff in Admin, Customer in Portal)

  // Status Management
  orderStatus: {
    type: String,
    enum: ORDER_STATUSES_ENUM,
    default: 'pending'
  },

  // Shipping Information Snapshot
  shippingAddress: {
    fullName: String,
    phone: String,
    street: String,
    ward: String,
    district: String,
    city: String,
    country: String
  },

  // Purchased Items Snapshot
  items: [{
    itemId: { type: mongoose.Schema.Types.ObjectId, ref: 'items' },
    variantId: { type: mongoose.Schema.Types.ObjectId },
    supplierId: { type: mongoose.Schema.Types.ObjectId, ref: 'suppliers' }, // Link to supplier for dashboard filtering

    // Hardcoded snapshot data to prevent future item changes affecting history
    itemName: String,
    sku: String,
    attributes: { type: mongoose.Schema.Types.Mixed }, // { color: "red", size: "L" }
    price: Number, // Price at moment of purchase
    quantity: Number,
    thumbnail: { type: Object, default: null } // Can be string URL or Object { url: ... }
  }],

  // Calculations
  itemsPrice: { type: Number, default: 0 },
  shippingFee: { type: Number, default: 0 },
  discountAmount: { type: Number, default: 0 },
  totalAmount: { type: Number, required: true },

  currency: { type: String, default: 'VND' },

  // Payment Status Summary
  paymentStatus: {
    type: String,
    enum: PAYMENT_STATUSES_ENUM,
    default: 'unpaid'
  },
  paidAmount: { type: Number, default: 0 },
  paymentMethod: { type: String, enum: PAYMENT_METHODS_ENUM, default: 'cash' },

  channel: {
    type: String,
    enum: TRANSACTION_SOURCES_ENUM,
    default: 'admin'
  },

  bankingDetails: {
    bankName: String,
    number: String,
    owner: String,
    qrCode: Object
  },
  note: { type: String },
  history: { type: [ChangeDataSchema], default: [] }, // Records Staff/System actions (By Staff ID)
  createdAt: { type: Number },
  updatedAt: { type: Number }
}, { timestamps: { currentTime: () => Date.now() } })

// ============================================
// DATABASE INDEXES FOR PERFORMANCE
// ============================================

// 1. Customer & User Lookups
OrderSchema.index({ customerId: 1, createdAt: -1 }) // Customer order history
OrderSchema.index({ userId: 1 }) // Linked Buyer User

// 2. Status Filters (Most common queries)
OrderSchema.index({ orderStatus: 1, createdAt: -1 }) // Filter by order status
OrderSchema.index({ paymentStatus: 1, orderStatus: 1 }) // Payment + order status
OrderSchema.index({ orderStatus: 1, paymentStatus: 1, createdAt: -1 }) // Compound for dashboard

// 3. Date Range Queries
OrderSchema.index({ createdAt: -1 }) // Recent orders
OrderSchema.index({ updatedAt: -1 }) // Recently updated

// 4. Supplier Analytics
OrderSchema.index({ 'items.supplierId': 1, orderStatus: 1 }) // Orders by supplier

// 5. Item Analytics
OrderSchema.index({ 'items.itemId': 1 }) // Orders containing specific item

export const Order = mongoose.models.orders || mongoose.model<IOrderDocument>('orders', OrderSchema)
