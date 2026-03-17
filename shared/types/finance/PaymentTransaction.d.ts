import type {
  TransactionType,
  TransactionSource,
  RefModel,
  PartnerType,
  PaymentMethod,
  TransactionStatus
} from '../utils/constants'

declare global {
  namespace Models {
    export interface PaymentTransaction {
      amount: number
      type: TransactionType
      category: string
      source: TransactionSource
      referenceId: string
      referenceModel: RefModel
      referenceCode?: string
      partnerId: string
      partnerType: PartnerType
      method: PaymentMethod
      status: TransactionStatus
      note?: string
      bankingDetails?: Common.IBankAccount
      createdBy?: string
      createdAt?: number
      updatedAt?: number
    }
  }
}
