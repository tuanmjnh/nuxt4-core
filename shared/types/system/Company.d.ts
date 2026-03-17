export { }
declare global {
  namespace Models {
    export interface Company {
      _id: string
      name: LocalizedString
      shortName?: LocalizedString
      slogan?: LocalizedString
      badge?: LocalizedString
      desc?: LocalizedString
      address?: {
        address: LocalizedString
        isDefault: boolean
        sort: number
      }[]
      phone?: string
      fax?: string
      email?: string
      website?: string
      hotline?: string
      taxCode?: string
      logo?: Common.IFileAttach | string
      favicon?: Common.IFileAttach | string
      banner?: Common.IFileAttach
      gallery?: {
        url: string
        public_id: string
        title: LocalizedString
        subtitle: LocalizedString
        badge: LocalizedString
        link: string
        sort: number
      }[]
      mapEmbed?: string
      social?: Common.ISocialLink[]
      openingHours?: LocalizedString
      bankAccounts?: {
        bankName: string,
        number: string,
        owner: string,
        qrCode?: Common.IFileAttach
      }[]
      seo?: Common.ISeoData
      history?: Common.IChangeData[] | null
      createdAt?: number
      updatedAt?: number
    }
  }
}
