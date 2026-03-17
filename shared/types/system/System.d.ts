export { }
declare global {
  namespace Models {
    interface Company {
      _id: string; name: LocalizedString; shortName?: LocalizedString; slogan?: LocalizedString
      badge?: LocalizedString; desc?: LocalizedString
      address?: { address: LocalizedString; isDefault: boolean; sort: number }[]
      phone?: string; fax?: string; email?: string; website?: string; hotline?: string; taxCode?: string
      logo?: Common.IFileAttach | string; favicon?: Common.IFileAttach | string; banner?: Common.IFileAttach
      gallery?: { url: string; public_id: string; title: LocalizedString; subtitle: LocalizedString; badge: LocalizedString; link: string; sort: number }[]
      mapEmbed?: string; social?: Common.ISocialLink[]; openingHours?: LocalizedString
      bankAccounts?: { bankName: string; number: string; owner: string; qrCode?: Common.IFileAttach }[]
      seo?: Common.ISeoData; history?: Common.IChangeData[] | null; createdAt?: number; updatedAt?: number
    }
    interface Menu {
      _id: string; title: LocalizedString; slug: LocalizedString; position: string | null
      isActive: boolean; sort: number
      settings?: { autoAddPages: boolean; showTitle: boolean; defaultVisible: boolean; permissionType: 'public' | 'guest' | 'auth' | 'auth_roles'; defaultRoles: any[] }
      itemsCount?: number; history?: Common.IChangeData[] | null; isDeleted: boolean; deletedAt?: number; createdAt?: number; updatedAt?: number
    }
    type MenuPermissionType = 'public' | 'guest' | 'auth' | 'auth_roles'
    interface MenuItem {
      _id: string; menu: any; pid?: any; title: LocalizedString; type: string
      url?: LocalizedString; refId?: string | null; tags?: string[] | any[]
      target: string; icon?: string; cssClass?: string; sort: number; isVisible: boolean
      permission: { type: MenuPermissionType; roles: (Models.Role | string)[] }
      createdAt?: number; updatedAt?: number
    }
    interface Notification {
      _id: string; recipientId: string | User; taskId: string | NotificationTask
      isRead: boolean; createdAt: number; updatedAt: number
    }
    interface NotificationTask {
      _id: string; title: string; message: string; type: string; senderId?: string | User
      recipientType: 'all' | 'role' | 'users'; targetRoles?: string[]; actionUrl?: string
      correlationId?: string; priority?: 'low' | 'normal' | 'high'; data?: Record<string, any>
      stats?: { totalSent: number; totalRead: number }; expiresAt?: number; createdAt?: number; updatedAt?: number
    }
  }
}
