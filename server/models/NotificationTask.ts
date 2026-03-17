import mongoose from 'mongoose'

export interface INotificationTaskDocument extends Omit<Models.NotificationTask, '_id'>, mongoose.Document { }

const NotificationTaskSchema = new mongoose.Schema<INotificationTaskDocument>({
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: { type: String, required: true },
  senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'users' },
  recipientType: { type: String, enum: ['all', 'role', 'users'], default: 'all' },
  targetRoles: [{ type: mongoose.Schema.Types.ObjectId, ref: 'roles' }],
  actionUrl: String,
  correlationId: { type: String, unique: true, sparse: true },
  priority: { type: String, default: 'normal' },
  data: mongoose.Schema.Types.Mixed,
  stats: {
    totalSent: { type: Number, default: 0 },
    totalRead: { type: Number, default: 0 }
  },
  expiresAt: Number,
  createdAt: { type: Number },
  updatedAt: { type: Number }
}, { timestamps: { currentTime: () => Date.now() } })

export const NotificationTask: mongoose.Model<INotificationTaskDocument> = mongoose.models.notification_tasks || mongoose.model<INotificationTaskDocument>('notification_tasks', NotificationTaskSchema)
