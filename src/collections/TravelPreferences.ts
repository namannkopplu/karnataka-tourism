import type { CollectionConfig } from 'payload'
import { isAppUser, isOwner } from './access'

export const TravelPreferences: CollectionConfig = {
  slug: 'travel-preferences',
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
    { name: 'defaultStartLocation', type: 'text' },
    { name: 'budgetStyle', type: 'select', options: ['Budget-friendly', 'Moderate', 'Premium'] },
    { name: 'transport', type: 'select', options: ['Personal car', 'Bike', 'Bus', 'Train', 'Mixed'] },
    { name: 'pace', type: 'select', options: ['Relaxed', 'Balanced', 'Fast-paced'] },
    { name: 'accessibilityNotes', type: 'textarea' },
  ],
}
