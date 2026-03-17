declare namespace Models {
  export interface ItemCategory {
    _id: string
    tenantId: string
    fullPath: LocalizedString
    title: LocalizedString
    slug: LocalizedString
    pid?: string | Models.ItemCategory
    ancestors?: Array<{ _id: string, title: string, slug: string }>

    image?: any // string or cloud file
    banner?: any // string or cloud file
    thumbnail?: any // string or cloud file
    gallery?: any[] // array of string or cloud file

    displayOrder: number

    attributes?: string[] | Models.Attribute[]
    tags?: Models.ITag[]

    description?: LocalizedString

    // SEO
    seo: Common.ISeoData
    sort: number
    isDeleted?: boolean
    history?: Common.IChangeData[] | null
    createdAt?: number
    updatedAt?: number
    deletedAt?: number
    searchString?: string
  }
}
