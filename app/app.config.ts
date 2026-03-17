import { version } from '../package.json'

export default defineAppConfig({
  toaster: {
    position: 'top-right' as const,
    duration: 5000,
    max: 5,
    expand: true
  },
  ui: {
    colors: {
      primary: 'blue',
      secondary: 'indigo',
      neutral: 'slate',
      info: 'cyan',
      success: 'teal',
      warning: 'yellow',
      error: 'red'
    },
    icons: {
      system: 'i-lucide-monitor',
      light: 'i-lucide-sun',
      dark: 'i-lucide-moon'
    }
  },
  // General system configuration — child apps override using a custom defineAppConfig
  system: {
    site_version: version,
    site_name: 'Nuxt4 App',
    site_icon: 'i-lucide-layout-dashboard',
    site_favicon: '/favicon.ico',
    site_description: '',
    site_footer_text: '',
    site_url: 'https://localhost:3000',
    api_url: '/api/v1',
    website_url: 'https://localhost:3001',
    keywords: '',
    maintenance_mode: false,
    public_registration: true,
    copyright: '',
    content_locale: 'vi',
    content_locales: ['vi', 'en'],
    vapid_public_key: '',
    finance_settings: {
      default_currency: 'VND',
      currency_display: 'symbol',
      thousand_separator: '.',
      decimal_separator: ',',
      decimal_digits: 0
    },
    date_settings: {
      date_format: 'dd/MM/yyyy',
      time_format: 'HH:mm',
      datetime_format: 'dd/MM/yyyy HH:mm',
      timezone: 'Asia/Ho_Chi_Minh',
      display_timezone: true,
      first_day_of_week: 1
    },
    // Status configs — Child apps can be merged/overridden.
    purchase_order_status: [
      { value: 'draft', label: 'status.draft', color: 'neutral' },
      { value: 'ordered', label: 'status.ordered', color: 'info' },
      { value: 'receiving', label: 'status.receiving', color: 'warning' },
      { value: 'pending', label: 'status.pending', color: 'secondary' },
      { value: 'completed', label: 'status.completed', color: 'primary' },
      { value: 'cancelled', label: 'status.cancelled', color: 'error' }
    ],
    payment_status: [
      { value: 'unpaid', label: 'status.unpaid', color: 'error' },
      { value: 'partial', label: 'status.partial', color: 'warning' },
      { value: 'paid', label: 'status.paid', color: 'success' },
      { value: 'refunded', label: 'status.refunded', color: 'neutral' }
    ],
    content_status: [
      { value: 'draft', label: 'status.draft', color: 'neutral' },
      { value: 'published', label: 'status.published', color: 'success' },
      { value: 'scheduled', label: 'status.scheduled', color: 'info' },
      { value: 'archived', label: 'status.archived', color: 'warning' }
    ],
    order_status: [
      { value: 'pending', label: 'status.pending', color: 'warning' },
      { value: 'processing', label: 'status.processing', color: 'info' },
      { value: 'shipped', label: 'status.shipped', color: 'primary' },
      { value: 'completed', label: 'status.completed', color: 'success' },
      { value: 'cancelled', label: 'status.cancelled', color: 'error' }
    ],
    common_status: [
      { value: 'active', label: 'status.active', color: 'success' },
      { value: 'inactive', label: 'status.inactive', color: 'error' }
    ],
    payment_method: [
      { value: 'cash', label: 'finance.payment_methods.cash', color: 'neutral' },
      { value: 'banking', label: 'finance.payment_methods.banking', color: 'primary' },
      { value: 'card', label: 'finance.payment_methods.card', color: 'info' },
      { value: 'cod', label: 'finance.payment_methods.cod', color: 'warning' },
      { value: 'other', label: 'finance.payment_methods.other', color: 'neutral' }
    ],
    inventory_txn_type: [
      { value: 'import', label: 'inventory.transaction_types.import', color: 'success' },
      { value: 'export', label: 'inventory.transaction_types.export', color: 'primary' },
      { value: 'return_in', label: 'inventory.transaction_types.return_in', color: 'success' },
      { value: 'return_out', label: 'inventory.transaction_types.return_out', color: 'error' },
      { value: 'transfer_in', label: 'inventory.transaction_types.transfer_in', color: 'info' },
      { value: 'transfer_out', label: 'inventory.transaction_types.transfer_out', color: 'info' },
      { value: 'adjustment_inc', label: 'inventory.transaction_types.adjustment_inc', color: 'success' },
      { value: 'adjustment_dec', label: 'inventory.transaction_types.adjustment_dec', color: 'error' }
    ]
  }
})
