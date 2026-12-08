import type { CollectionConfig } from 'payload'
import { isAdmin, publicRead } from './access'

export const DestinationCategories: CollectionConfig = {
  slug: 'destination-categories',
  admin: { group: 'Karnataka Guide', useAsTitle: 'name' },
  access: { create: isAdmin, delete: isAdmin, read: publicRead, update: isAdmin },
  fields: [
    { name: 'name', type: 'text', required: true, unique: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'description', type: 'textarea' },
  ],
}
