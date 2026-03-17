import mongoose from 'mongoose'
import { ChangeDataSchema, LocalizedString, LocalizedStringArray, SocialLinkSchema, SeoDataSchema, BankAccountSchema } from './Schemas'

export interface ICompanyDocument extends Omit<Models.Company, '_id'>, mongoose.Document { }

const CompanySchema = new mongoose.Schema<ICompanyDocument>({
  name: LocalizedString,
  shortName: LocalizedString,
  slogan: LocalizedString,
  badge: LocalizedString,
  desc: LocalizedString,
  address: [{
    address: LocalizedString,
    isDefault: { type: Boolean, default: false },
    sort: { type: Number, default: 0 }
  }],
  phone: String,
  fax: String,
  email: String,
  website: String,
  hotline: String,
  taxCode: String,
  logo: { type: Object, default: null },
  favicon: { type: Object, default: null },
  banner: { type: Object, default: null },
  gallery: [{
    url: String,
    public_id: String,
    title: LocalizedString,
    subtitle: LocalizedString,
    badge: LocalizedString,
    link: String,
    sort: { type: Number, default: 0 }
  }],
  mapEmbed: String,
  social: [SocialLinkSchema],
  openingHours: LocalizedString,
  bankAccounts: [BankAccountSchema],
  seo: SeoDataSchema,
  history: { type: [ChangeDataSchema], default: [] },
  createdAt: { type: Number },
  updatedAt: { type: Number }
}, { timestamps: { currentTime: () => Date.now() } })

export const Company = mongoose.models.companies || mongoose.model<ICompanyDocument>('companies', CompanySchema)
