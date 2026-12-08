import type { CollectionConfig } from 'payload'
import { isAdmin, publicRead } from './access'

export const Districts: CollectionConfig = {
  slug: 'districts',
  admin: { group: 'Karnataka Guide', useAsTitle: 'name' },
  access: { create: isAdmin, delete: isAdmin, read: publicRead, update: isAdmin },
  fields: [
    { name: 'name', type: 'text', required: true, unique: true, index: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'description', type: 'textarea', required: true },
    { name: 'region', type: 'select', options: ['North', 'South', 'Coastal', 'Central', 'Malnad'] },
    { name: 'mapName', type: 'text', admin: { description: 'Name used by the historical SVG map.' } },
    { name: 'featuredImage', type: 'upload', relationTo: 'media' },
  ],
}
