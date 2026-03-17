declare namespace Models {
  export interface ContentCategory {
    _id: string
    tenantId: string
    fullPath: LocalizedString
    title: LocalizedString
    slug: LocalizedString
    description?: LocalizedString
    pid?: string | Models.ContentCategory | null
    type: string // 'news', 'tutorial', 'case-study', 'event', 'promotion', 'review', etc.
    image?: any // string or cloud file
    banner?: any // string or cloud file
    thumbnail?: any // string or cloud file
    gallery?: any[] // array of string or cloud file
    attributes?: string[] | Models.Attribute[]
    tags?: Models.ITag[]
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
