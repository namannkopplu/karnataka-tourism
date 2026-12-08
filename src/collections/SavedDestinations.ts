import type { CollectionConfig } from 'payload'
import { isAppUser, isOwner } from './access'

export const SavedDestinations: CollectionConfig = {
  slug: 'saved-destinations',
  admin: { hidden: true },
  access: { create: isAppUser, delete: isOwner, read: isOwner, update: isOwner },
  hooks: {
    beforeValidate: [
      ({ data, req, operation }) => {
        if (operation === 'create' && req.user?.collection === 'users') {
          return { ...data, owner: req.user.id }
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'owner',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      index: true,
      access: { create: () => false, update: () => false },
    },
    { name: 'attraction', type: 'relationship', relationTo: 'attractions', required: true, index: true },
  ],
}
