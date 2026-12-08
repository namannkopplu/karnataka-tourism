import fs from 'fs'
import path from 'path'
import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { en as adminLanguage } from '@payloadcms/translations/languages/en'
import { fileURLToPath } from 'url'
import { Admins } from './collections/Admins'
import { Media } from './collections/Media'
import { Folders } from './collections/Folders'
import { Tags } from './collections/Tags'
import { Attractions } from './collections/Attractions'
import { DestinationCategories } from './collections/DestinationCategories'
import { Districts } from './collections/Districts'
import { SavedDestinations } from './collections/SavedDestinations'
import { TravelItineraries } from './collections/TravelItineraries'
import { TravelPreferences } from './collections/TravelPreferences'
import { Users } from './collections/Users'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const dbUrl = process.env.VERCEL
  ? 'file:/tmp/payload.db'
  : (() => {
      const dataDir = path.resolve(dirname, '../data')
      if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true })
      return 'file:./data/payload.db'
    })()

export default buildConfig({
  admin: {
    user: Admins.slug,
    constrainWidth: true,
    dashboard: {
      widgets: [],
      defaultLayout: [
        { widgetSlug: 'activity', width: 'full' },
        { widgetSlug: 'collections', width: 'full' },
      ],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  db: sqliteAdapter({
    client: {
      url: dbUrl,
    },
  }),
  secret: process.env.PAYLOAD_SECRET || 'karnataka-tourism-dev-secret-change-in-production',
  i18n: {
    fallbackLanguage: 'en',
    supportedLanguages: { 'en': adminLanguage },
  },
  collections: [
    Admins,
    Users,
    Media,
    Folders,
    Tags,
    Districts,
    DestinationCategories,
    Attractions,
    SavedDestinations,
    TravelItineraries,
    TravelPreferences,
  ],
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  localization: {
    locales: [{ code: 'en', label: 'English' }],
    fallback: true,
    defaultLocale: 'en',
  },
  plugins: [],
})
