export { }

declare global {
  namespace Models {

    type ItemType = 'simple' | 'variable'
    interface LocalizedString {
      [key: string]: string
    }

    type ItemSerialStatus = 'available' | 'sold' | 'transferring' | 'defective' | 'returned'

    interface ItemSerial {
      _id: string
      code: string
      itemId: string
      variantId?: string
      warehouseId: string
      status: ItemSerialStatus
      importPoId?: string
      soldOrderId?: string
      soldToCustomerId?: string
      importedAt: number
      soldAt?: number
      warrantyEndAt?: number
      createdAt?: number
      updatedAt?: number
    }

    interface ShippingData {
      weight: number
      length: number
      width: number
      height: number
    }

    // 1. Technical Specs (Thông số kỹ thuật)
    interface ItemAttribute {
      _id?: string
      k: string
      v: string
      group?: string
    }

    // 2. Variant Options (Tùy chọn biến thể)
    interface ItemOptionValue {
      label: string
      value: string
      meta?: string
    }

    interface ItemOption {
      title: string
      code: string
      ui_type: 'text' | 'color' | 'image' | 'dropdown' | 'radio'
      values: ItemOptionValue[]
    }

    // Used in variants to store the specific selection
    interface ItemVariantAttribute {
      k: string
      v: string
    }

    interface SupplierPrice {
      supplierId: string
      price: number
      currency: string
      supplierSku: string
      moq: number
      leadTime: number
      notes: string
      isPreferred: boolean
      updatedAt: number
    }

    interface ItemVariant {
      _id: string
      sku: string

      barcode?: string
      qrCode?: string

      // Specific attributes for this variant (e.g., Color="Red")
      attributes: ItemVariantAttribute[]

      basePrice: number
      salePrice?: number
      lastImportPrice?: number
      supplierPrices: SupplierPrice[]
      prices: { k: string, v: number }[]

      stock: number
      reserved: number
      minStock?: number
      manageStock: boolean

      hasImei: boolean

      thumbnail?: any

      shipping?: ShippingData
    }

    interface Item {
      _id: string
      tenantId: string
      fullPath: LocalizedString
      title: LocalizedString
      slug: LocalizedString
      description: LocalizedString
      shortDesc?: LocalizedString

      categories?: (string | ItemCategory)[]

      sku?: string
      basePrice: number
      salePrice?: number
      lastImportPrice?: number,
      supplierPrices: SupplierPrice[]
      prices: { k: string, v: number }[]

      barcode?: string
      qrCode?: string

      stock: number
      reserved: number
      minStock?: number
      manageStock: boolean

      shipping?: ShippingData

      hasImei: boolean

      // Technical Attributes (Specs)
      attributes: ItemAttribute[]

      // Variant Configuration Options
      options: ItemOption[]

      variants: ItemVariant[]

      type: ItemType
      status: StatusType
      isActive: boolean

      thumbnail?: any
      gallery?: any[]
      tags?: ITag[]
      seo: Common.ISeoData
      uom?: string

      // Display Settings
      display: {
        flags: string[]
        priority: number
        showOnHome: boolean
      }

      views: number
      sales: number
      sort: number
      isDeleted?: boolean
      history?: Common.IChangeData[] | null
      publishedAt?: number
      createdAt?: number
      updatedAt?: number
      deletedAt?: number
      searchString?: string
    }
  }
}
