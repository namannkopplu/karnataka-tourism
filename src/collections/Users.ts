import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: { hidden: true, useAsTitle: 'email' },
  access: {
    create: () => true,
    delete: ({ req }) => req.user?.collection === 'users' && { id: { equals: req.user.id } },
    read: ({ req }) => req.user?.collection === 'users' && { id: { equals: req.user.id } },
    update: ({ req }) => req.user?.collection === 'users' && { id: { equals: req.user.id } },
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'homeCity', type: 'text' },
  ],
}
