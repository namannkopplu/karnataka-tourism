import type { CollectionConfig } from 'payload'
import { isAdmin, publicRead } from './access'

export const Attractions: CollectionConfig = {
  slug: 'attractions',
  admin: {
    group: 'Karnataka Guide',
    useAsTitle: 'name',
    defaultColumns: ['name', 'district', 'category', 'isHiddenGem', 'popularity'],
  },
  access: { create: isAdmin, delete: isAdmin, read: publicRead, update: isAdmin },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'district', type: 'relationship', relationTo: 'districts', required: true, index: true },
    { name: 'locality', type: 'text' },
    { name: 'category', type: 'relationship', relationTo: 'destination-categories', required: true, index: true },
    { name: 'shortDescription', type: 'textarea', required: true },
    { name: 'description', type: 'textarea', required: true },
    { name: 'significance', type: 'textarea' },
    { name: 'whyVisit', type: 'textarea', required: true },
    { name: 'isHiddenGem', type: 'checkbox', defaultValue: false, index: true },
    {
      name: 'popularity',
      type: 'select',
      required: true,
      defaultValue: 'regional',
      options: [
        { label: 'Iconic', value: 'iconic' },
        { label: 'Popular', value: 'popular' },
        { label: 'Regional favourite', value: 'regional' },
        { label: 'Lesser known', value: 'lesser-known' },
      ],
    },
    { name: 'address', type: 'text', required: true },
    {
      name: 'coordinates',
      type: 'group',
      fields: [
        { name: 'latitude', type: 'number' },
        { name: 'longitude', type: 'number' },
      ],
    },
    { name: 'visitDuration', type: 'text', required: true },
    { name: 'entryFee', type: 'text' },
    { name: 'openingHours', type: 'text' },
    { name: 'bestTime', type: 'text', required: true },
    {
      name: 'visitorTypes',
      type: 'select',
      hasMany: true,
      options: ['Families', 'Solo travellers', 'Couples', 'Groups', 'Seniors', 'Children', 'Adventure travellers'],
    },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    { name: 'nearbyAttractions', type: 'relationship', relationTo: 'attractions', hasMany: true },
    {
      name: 'sources',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
  ],
}
