# nuxt4-core

Nuxt 4 Layer is a shared tool that allows you to share models, composables, utilities, i18n, and authentication across all apps.

## Structure

```
nuxt4-core/
├── app/
│   ├── app.config.ts          # Default system config (override in child app)
│   ├── composables/core/      # useAPI, useCurrency, useDateTime, useContentLocale...
│   ├── middleware/            # auth.ts, guest.ts (route guard)
│   └── plugins/               # format.ts (v-format-text directive)
├── server/
│   ├── models/                # User, UserSession, Role, SystemRoute, SystemConfig, Schemas
│   ├── services/              # config.service.ts (in-memory config cache)
│   └── utils/                 # mongo.database, mongo.helper, jwt, crud, permissions...
├── shared/
│   └── utils/                 # constants.ts, helper.ts, ua.ts
├── i18n/locales/              # vi.json, en.json (base keys — app con merge thêm)
└── nuxt.config.ts             # Modules chung: @nuxt/ui, i18n, pinia, mongoose...
```

---

## How to use

### 1. Dev local (extends the path)

In `nuxt4-cms/nuxt.config.ts` or `nuxt4-website/nuxt.config.ts`:

```ts
export default defineNuxtConfig({
  extends: ["../nuxt4-core"], // relative path
  modules: [
    // Only add modules SPECIFIC to this app
    // nuxt4-cms: '@vite-pwa/nuxt', tiptap, ...
    // nuxt4-website: '@nuxt/content', '@nuxtjs/sitemap', ...
  ],
});
```

### 2. Deploy Vercel (extends via GitHub)

```ts
export default defineNuxtConfig({
  extends: ["github:tuanmjnh/nuxt4-core"],
  // or specify branch/tag:
  // extends: ['github:tuanmjnh/nuxt4-core#main'],
});
```

### 3. Auto-switch based on environment

```ts
export default defineNuxtConfig({
  extends: [
    process.env.NODE_ENV === "development"
      ? "../nuxt4-core"
      : "github:tuanmjnh/nuxt4-core",
  ],
});
```

---

## Override from child app

### Override app.config.ts

```ts
// nuxt4-cms/app/app.config.ts
export default defineAppConfig({
  ui: { colors: { primary: "blue" } },
  system: {
    site_name: "Nuxt4 CMS",
    // Only override what's different — Nuxt automatically deep merges with core
  },
});
```

### Add i18n keys

```
nuxt4-cms/i18n/locales/vi.json  ← merge with core/i18n/locales/vi.json
```

### Add composables/stores

Place in `nuxt4-cms/app/composables/` or `app/stores/` — auto-import, no manual import needed.

### Add server routes/models

Place in `nuxt4-cms/server/api/` or `server/models/` — automatically merge with layer.

---

## Installation (child app)

```bash
# In nuxt4-cms or nuxt4-website
pnpm install

# .env
MONGODB_URI=mongodb://localhost:27017
MONGODB_NAME=nuxt4-cms
JWT_SECRET=your-secret
JWT_REFRESH_SECRET=your-refresh-secret
```

---

## Important notes

- **Nuxt Layer** automatically merges: `components/`, `composables/`, `pages/`, `layouts/`, `middleware/`, `plugins/`, `server/`
- Child app **overrides** by creating a file with the same name — the child app's file has higher priority than the layer
- `i18n` needs to configure `mergeLocales: true` in the child app if you want to merge instead of replace
- Mongoose models use `mongoose.models.X || mongoose.model(...)` to avoid re-registering during HMR
