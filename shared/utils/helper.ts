import { useI18n } from 'vue-i18n'

export const removeById = <T extends { _id?: string | number } | any>(
  items: T[],
  id: string | number,
  key: keyof T = '_id' as keyof T
): T[] => {
  const index = items.findIndex((item) => item[key] === id)
  if (index !== -1) {
    items.splice(index, 1)
  }
  return items
}

export const formatDate = (dateString?: string | number | Date | null) => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  })
}
/**
* Basic date format
* @param date - Date object or ISO string
* @param style - 'date' | 'time' | 'full'
*/
export const formatDateStyle = (date: string | Date | number | undefined | null, style: 'date' | 'time' | 'full' = 'date'): string => {
  if (!date) return ''
  const d = new Date(date)
  if (isNaN(d.getTime())) return ''

  const { locale } = useI18n()
  // Map locale if needed, or use directly
  const currentLocale = locale.value === 'vi' ? 'en-VN' : 'en-US'

  const intlOptions: Intl.DateTimeFormatOptions = {}

  if (style === 'date') {
    intlOptions.day = '2-digit'
    intlOptions.month = '2-digit'
    intlOptions.year = 'numeric'
  } else if (style === 'time') {
    intlOptions.hour = '2-digit'
    intlOptions.minute = '2-digit'
  } else if (style === 'full') {
    intlOptions.day = '2-digit'
    intlOptions.month = '2-digit'
    intlOptions.year = 'numeric'
    intlOptions.hour = '2-digit'
    intlOptions.minute = '2-digit'
  }

  return new Intl.DateTimeFormat(currentLocale, intlOptions).format(d)
}

/**
* (Bonus) Format relative time (e.g. 5 minutes ago)
* Note: For perfect accuracy, you need a library like dayjs,
* this is the lightest Native JS version.
*/
export const formatTimeAgo = (date: string | Date | number | undefined | null) => {
  if (!date) return ''
  const d = new Date(date)
  const now = new Date()
  const diff = (now.getTime() - d.getTime()) / 1000 // seconds

  const { locale } = useI18n()
  const currentLocale = locale.value === 'vi' ? 'en-VN' : 'en-US'
  const rtf = new Intl.RelativeTimeFormat(currentLocale, { numeric: 'auto' })

  if (diff < 60) return rtf.format(-Math.floor(diff), 'second')
  if (diff < 3600) return rtf.format(-Math.floor(diff / 60), 'minute')
  if (diff < 86400) return rtf.format(-Math.floor(diff / 3600), 'hour')
  return rtf.format(-Math.floor(diff / 86400), 'day')
}

export const formatNumber = (value: number | string | undefined | null, intlOptions?: Intl.NumberFormatOptions): string => {
  if (value === undefined || value === null || value === '') return '0'

  const num = Number(value)
  if (isNaN(num)) return '0'

  // Default Vietnamese (vi-VN), you can change to 'en-US' if you want commas
  return new Intl.NumberFormat('vi-VN', {
    maximumFractionDigits: 2, // Maximum 2 odd numbers
    ...intlOptions
  }).format(num)
}

/**
* Currency format (eg: 100000 -> 100.000 VND)
*/
export const formatCurrency = (value: number | string | undefined | null, currency = 'VND'): string => {
  if (value === undefined || value === null || value === '') return '0 VND'

  const num = Number(value)
  if (isNaN(num)) return '0 ₫'

  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: currency,
    maximumFractionDigits: 0 // VND usually does not use odd numbers
  }).format(num)
}

/**
 * Get random integer between min and max (inclusive)
 */
export const getRandomInteger = (min: number, max: number) => {
  min = Math.ceil(min)
  max = Math.floor(max)
  // The maximum is inclusive and the minimum is inclusive
  return Math.floor(Math.random() * (max - min + 1)) + min
}

/**
* Shortened format for large numbers (eg: 1,200,000 -> 1.2M or 1.2 million)
*/
export const formatCompactNumber = (value: number | string | undefined | null) => {
  const num = Number(value || 0)

  return new Intl.NumberFormat('vi-VN', {
    notation: 'compact',
    compactDisplay: 'short',
    maximumFractionDigits: 1
  }).format(num)
}

export const toSlug = (str: string) => {
  return str
    .trim()
    .toLowerCase()
    .normalize('NFD') // Separate accents from characters
    .replace(/[\u0300-\u036f]/g, '') // Remove accents
    .replace(/[đĐ]/g, 'd') // Convert đ -> d
    .replace(/([^0-9a-z-\s])/g, '') // Remove special characters
    .replace(/(\s+)/g, '-') // Convert spaces to dashes
    .replace(/-+/g, '-') // Remove excess dashes
    .replace(/^-+|-+$/g, '') // Remove terminal dashes
}

export const minifySvg = (svg: string) => {
  return svg
    .trim()
    .replace(/<!--.*?-->/gs, '') // Remove comments
    .replace(/>\s+</g, '><') // Remove spaces between tags
    .replace(/\s{2,}/g, ' ') // Collapse multiple spaces
    .replace(/\r?\n|\r/g, '') // Remove newlines
}

// Helper: 'vi' → '🇻🇳', 'en' → '🇺🇸'
export const getFlagEmoji = (code: string) => {
  // Take the first two characters of the locale code as the country code.
  const country = code.split('-').pop()?.toUpperCase() ?? code.slice(0, 2).toUpperCase()
  return [...country].map(c => String.fromCodePoint(0x1F1E6 - 65 + c.charCodeAt(0))).join('')
}

export const getFaviconHref = (val?: string) => {
  if (!val) return '/favicon.ico'

  const trimmed = val.trim()
  if (trimmed.startsWith('<svg')) {
    try {
      // Safer base64 encoding (isomorphic)
      const base64 = (typeof Buffer !== 'undefined')
        ? Buffer.from(trimmed).toString('base64')
        : btoa(unescape(encodeURIComponent(trimmed)))
      return `data:image/svg+xml;base64,${base64}`
    } catch (e) {
      console.error('Favicon SVG encoding error:', e)
      return '/favicon.ico'
    }
  }
  return val
}

/**
 * Format image source for SEO / Meta tags.
 * Handles: URLs, Localized objects, and Raw SVG strings.
 * If siteUrl is provided, it ensures relative paths become absolute.
 */
export const formatImageUrl = (img: string | any, siteUrl?: string) => {
  if (!img) return undefined
  let url = ''

  // Support IFileAttach object or localized string
  if (typeof img === 'object') {
    url = img.url || ''
  } else if (typeof img === 'string') {
    url = img.trim()
  }

  if (!url) return undefined

  // Handle Raw SVG by converting to Data URI
  if (url.startsWith('<svg')) {
    try {
      const base64 = (typeof Buffer !== 'undefined')
        ? Buffer.from(url).toString('base64')
        : btoa(unescape(encodeURIComponent(url)))
      return `data:image/svg+xml;base64,${base64}`
    } catch (e) {
      console.error('SVG encoding error:', e)
      return undefined
    }
  }

  // Ensure absolute URL for SEO
  if (siteUrl && url.startsWith('/') && !url.startsWith('//')) {
    return `${siteUrl.replace(/\/$/, '')}${url}`
  }

  return url
}

/**
 * Generate canonical URL
 */
export const getCanonicalUrl = (siteUrl: string, currentPath: string) => {
  const p = currentPath === '/' ? '' : currentPath
  const baseUrl = (siteUrl || '').replace(/\/$/, '')
  return `${baseUrl}${p}`
}

/**
 * Generate alternate language links (hreflang)
 */
export const getAlternateLinks = (siteUrl: string, currentPath: string, locales: any[]) => {
  const baseUrl = (siteUrl || '').replace(/\/$/, '')
  const links = locales.map((l: any) => {
    // Basic logic for alternate links, Adjust based on i18n strategy (prefix_except_default)
    const localePath = currentPath.startsWith(`/${l.code}/`) || currentPath === `/${l.code}`
      ? currentPath
      : (l.code === 'vi' ? currentPath : `/${l.code}${currentPath}`)

    return {
      rel: 'alternate',
      hreflang: l.iso || l.code,
      href: `${baseUrl}${localePath}`
    }
  })

  // Add x-default link (usually the same as default/neutral locale)
  links.push({
    rel: 'alternate',
    hreflang: 'x-default',
    href: `${baseUrl}${currentPath}`
  })

  return links
}

export const isRawSvg = (val?: string) => {
  if (!val) return false
  const trimmed = val.trim()
  return (trimmed.startsWith('<svg') || trimmed.startsWith('<?xml')) && trimmed.includes('<svg')
}

export const isIconify = (url?: string) => {
  if (!url) return false
  const u = url.trim()
  if (u.startsWith('<svg')) return false
  return (u.includes(':') || u.startsWith('i-')) && !u.startsWith('http') && !u.startsWith('/')
}

export const isSpecialImage = (url?: string) => {
  const u = (url || '').toLowerCase()
  return u.match(/\.(ico|svg)$/) !== null
}

export const isImage = (url?: string) => {
  if (!url) return false
  const u = url.trim().toLowerCase()
  // Check for special images (.ico, .svg)
  if (isSpecialImage(u)) return true
  // Check for common image formats
  if (u.match(/\.(jpeg|jpg|gif|png|webp)$/) !== null) return true
  // Check for URL or relative path
  if (u.startsWith('http') || u.startsWith('/')) return true
  return false
}

/**
 * Detect asset type for display
 * @param val The source string (URL, Icon mapping, or Raw SVG)
 * @returns 'svg' | 'image' | 'icon'
 */
export const detectDisplayType = (val?: string) => {
  if (!val) return 'icon'
  if (isRawSvg(val)) return 'svg'
  if (isImage(val)) return 'image'
  return 'icon'
}

export const toCode = (str: string) => {
  return toSlug(str).replace(/-/g, '_').toUpperCase()
}

export const toNormalize = (string: string) => {
  return string
    .trim()
    .toLowerCase()
    .normalize('NFD') // Separate accents from characters
    .replace(/[\u0300-\u036f]/g, '') // Remove accents
    .replace(/[đĐ]/g, 'd') // Convert đ -> d
}

/**
 * Calculate fullPath for a specific language based on urlMode strategy
 */
export const calculateLocalizedPath = (pathOptions: {
  slug: string,
  type?: string,
  urlMode?: UrlMode,
  parentPath?: string
}) => {
  const { slug, type, urlMode = 'category', parentPath } = pathOptions
  if (!slug) return ''

  if (urlMode === 'flat') return slug
  if (urlMode === 'prefix' && type) return `${type}/${slug}`
  if (urlMode === 'category' && parentPath) return `${parentPath}/${slug}`

  return slug
}

/**
 * Escapes a string for use in a regular expression.
 */
export const escapeRegExp = (string: string) => {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') // $& means the whole matched string
}

/**
 * Escapes a string for use in a regular expression.
 */
export const escapeNormalize = (string: string) => {
  return escapeRegExp(toNormalize(string))
}

export const generateEan13 = () => {
  const result: number[] = []
  for (let i = 0; i < 12; i++) {
    result.push(Math.floor(Math.random() * 10))
  }
  let sum = 0
  for (let i = 0; i < 12; i++) {
    sum += result[i]! * (i % 2 === 0 ? 1 : 3)
  }
  const checksum = (10 - (sum % 10)) % 10
  result.push(checksum)
  return result.join('')
}

export const generateSku = () => {
  const random = Math.random().toString(36).substring(2, 10).toUpperCase()
  return `SKU-${random}`
}

export const generateCode = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
}

/**
 * Export data to CSV file
 * @param filename - Name of the file (without extension)
 * @param headers - Array of header strings
 * @param rows - Array of arrays containing data
 */
export const exportToCsv = (filename: string, headers: string[], rows: (string | number | null | undefined)[][]) => {
  const escapeCsv = (val: any) => {
    const str = String(val ?? '')
    return str.includes(',') || str.includes('"') || str.includes('\n')
      ? `"${str.replace(/"/g, '""')}"`
      : str
  }

  const csvContent = [
    headers.map(escapeCsv).join(','),
    ...rows.map(row => row.map(escapeCsv).join(','))
  ].join('\n')

  // Add UTF-8 BOM for Unicode support (Excel etc)
  const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.setAttribute('href', url)
  link.setAttribute('download', `${filename}.csv`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

/**
 * Parse CSV string to array of objects
 * @param csvText - The CSV string content
 * @returns Array of objects with keys from header row
 */
export const readCsv = (csvText: string): Record<string, string>[] => {
  // Strip BOM if present
  const cleanCsv = csvText.startsWith('\ufeff') ? csvText.slice(1) : csvText
  const lines = cleanCsv.trim().split(/\r?\n/)
  if (lines.length < 2) return []

  const headers = parseCsvLine(lines[0] || '')
  const result: Record<string, string>[] = []

  for (let i = 1; i < lines.length; i++) {
    const currentLine = parseCsvLine(lines[i] || '')
    if (currentLine.length === headers.length) {
      const obj: Record<string, string> = {}
      headers.forEach((header, index) => {
        obj[header.trim()] = currentLine[index]?.trim() || ''
      })
      result.push(obj)
    }
  }

  return result
}

const parseCsvLine = (line: string): string[] => {
  const result: string[] = []
  let startValueIndex = 0
  let inQuotes = false

  for (let i = 0; i < line.length; i++) {
    const char = line[i]

    if (char === '"') {
      inQuotes = !inQuotes
    } else if (char === ',' && !inQuotes) {
      let value = line.substring(startValueIndex, i)
      // Remove surrounding quotes and unescape double quotes
      if (value.startsWith('"') && value.endsWith('"')) {
        value = value.slice(1, -1).replace(/""/g, '"')
      }
      result.push(value)
      startValueIndex = i + 1
    }
  }
  // Push the last value
  let lastValue = line.substring(startValueIndex)
  if (lastValue.startsWith('"') && lastValue.endsWith('"')) {
    lastValue = lastValue.slice(1, -1).replace(/""/g, '"')
  }
  result.push(lastValue)

  return result
}

/**
 * Format phone number (eg: 0987654321 -> 0987 654 321)
 */
export const formatPhoneNumber = (phone?: string | number | null) => {
  if (!phone) return '-'
  const s = String(phone).replace(/\D/g, '')
  if (s.length === 10) {
    return s.replace(/(\d{3,4})(\d{3})(\d{3,4})/, '$1 $2 $3')
  }
  return s
}

/**
 * Extract YouTube video ID from URL
 */
export const getYoutubeId = (url: string) => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = url.match(regExp)
  return (match && match[2]?.length === 11) ? match[2] : null
}

/**
 * Get YouTube embed URL
 */
export const getYoutubeEmbedUrl = (url: string) => {
  const id = getYoutubeId(url)
  return id ? `https://www.youtube.com/embed/${id}` : ''
}

/**
 * Extract Vimeo video ID from URL
 */
export const getVimeoId = (url: string) => {
  const match = url.match(/(?:www\.|player\.)?vimeo.com\/(?:channels\/(?:\w+\/)?|groups\/(?:[^/]*)\/videos\/|album\/(?:\d+)\/video\/|video\/|)(\d+)(?:[a-zA-Z0-9_-]+)?/)
  return match ? match[1] : null
}

/**
 * Get Vimeo embed URL
 */
export const getVimeoEmbedUrl = (url: string) => {
  const id = getVimeoId(url)
  return id ? `https://player.vimeo.com/video/${id}` : ''
}

/**
 * Extract Facebook video ID from URL
 */
export const getFacebookId = (url: string) => {
  const match = url.match(/(?:facebook\.com\/(?:video\.php\?v=|watch\/\?v=|watch\/)|fb\.watch\/)([a-zA-Z0-9_-]+)/)
  return match ? match[1] : null
}

/**
 * Get Facebook embed URL
 */
export const getFacebookEmbedUrl = (url: string) => {
  const id = getFacebookId(url)
  return id ? `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=0` : ''
}

/**
 * Get SoundCloud embed URL
 */
export const getSoundCloudEmbedUrl = (url: string) => {
  if (!url.includes('soundcloud.com')) return ''
  return `https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true`
}

/**
 * Extract TikTok video ID from URL
 */
export const getTiktokId = (url: string) => {
  const match = url.match(/tiktok\.com\/.*\/video\/(\d+)/)
  return match ? match[1] : null
}

/**
 * Get TikTok embed URL
 */
export const getTiktokEmbedUrl = (url: string) => {
  const id = getTiktokId(url)
  return id ? `https://www.tiktok.com/embed/v2/${id}` : ''
}

/**
 * Extract DailyMotion video ID from URL
 */
export const getDailyMotionId = (url: string) => {
  const match = url.match(/(?:dailymotion\.com\/video\/|dai\.ly\/)([a-zA-Z0-9]+)/)
  return match ? match[1] : null
}

/**
 * Get DailyMotion embed URL
 */
export const getDailyMotionEmbedUrl = (url: string) => {
  const id = getDailyMotionId(url)
  return id ? `https://www.dailymotion.com/embed/video/${id}` : ''
}
/**
 * Download a file from a URL or raw string content (e.g. SVG)
 */
export const downloadFile = async (url: string, filename?: string) => {
  if (!url) return
  // Detect extension from URL or content
  let ext = 'bin'
  const urlExtMatch = url.match(/\.([a-z0-9]+)(?:[?#]|$)/i)
  if (urlExtMatch) ext = urlExtMatch[1]!

  const getCleanFilename = (baseName: string, fallbackExt: string) => {
    // If the baseName already has an extension that matches common formats,
    // we might want to preserve it, but toSlug will remove the dot.
    // Better to strip the existing extension if it exists, toSlug the name, and then append the correct ext.
    const lastDotIndex = baseName.lastIndexOf('.')
    let namePart = baseName
    let extPart = fallbackExt

    if (lastDotIndex !== -1 && lastDotIndex > 0) {
      const possibleExt = baseName.substring(lastDotIndex + 1).toLowerCase()
      if (['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'pdf', 'mp3', 'mp4', 'zip', 'json', 'csv'].includes(possibleExt)) {
        namePart = baseName.substring(0, lastDotIndex)
        extPart = possibleExt
      }
    }

    return `${toSlug(namePart)}.${extPart}`
  }

  // If it's a raw SVG
  if (isRawSvg(url)) {
    const finalFilename = getCleanFilename(filename || 'image', 'svg')
    const blob = new Blob([url], { type: 'image/svg+xml' })
    const blobUrl = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = blobUrl
    link.download = finalFilename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(blobUrl)
    return
  }

  // Handle Iconify icons (optional - usually icons are not downloaded as files,
  // but if needed we could skip or handle differently. For now, check if it's a URL/Path)
  if (isIconify(url)) {
    console.warn('Downloading Iconify icons directly is not supported yet.')
    return
  }

  // If it's a URL (image or other)
  try {
    const response = await fetch(url)
    const blob = await response.blob()
    const contentType = response.headers.get('content-type')

    if (contentType) {
      if (contentType.includes('image/png')) ext = 'png'
      else if (contentType.includes('image/jpeg')) ext = 'jpg'
      else if (contentType.includes('image/gif')) ext = 'gif'
      else if (contentType.includes('image/webp')) ext = 'webp'
      else if (contentType.includes('image/svg+xml')) ext = 'svg'
      else if (contentType.includes('application/pdf')) ext = 'pdf'
      else if (contentType.includes('audio/')) ext = contentType.split('/')[1] || 'mp3'
      else if (contentType.includes('video/')) ext = contentType.split('/')[1] || 'mp4'
    }

    const finalFilename = getCleanFilename(filename || 'download', ext)
    const blobUrl = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = blobUrl
    link.download = finalFilename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(blobUrl)
  } catch (error) {
    console.error('Download error:', error)
    // Fallback: try to open in new tab with download attribute
    const link = document.createElement('a')
    link.href = url
    link.target = '_blank'
    const finalFallbackName = getCleanFilename(filename || 'download', ext)
    link.download = finalFallbackName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
}
