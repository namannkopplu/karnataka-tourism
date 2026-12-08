import type { CollectionConfig } from 'payload'
import { isAppUser, isOwner } from './access'

export const TravelItineraries: CollectionConfig = {
  slug: 'travel-itineraries',
  admin: { hidden: true, useAsTitle: 'title' },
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
    { name: 'title', type: 'text', required: true },
    { name: 'startLocation', type: 'text', required: true },
    { name: 'destinations', type: 'relationship', relationTo: 'attractions', hasMany: true },
    { name: 'startDate', type: 'date' },
    { name: 'endDate', type: 'date' },
    { name: 'days', type: 'number', required: true, min: 1, max: 30 },
    { name: 'adults', type: 'number', required: true, min: 1, max: 30 },
    { name: 'children', type: 'number', defaultValue: 0, min: 0, max: 30 },
    { name: 'budgetStyle', type: 'select', required: true, options: ['Budget-friendly', 'Moderate', 'Premium', 'Custom'] },
    { name: 'customBudget', type: 'number', min: 0 },
    { name: 'transport', type: 'select', required: true, options: ['Personal car', 'Bike', 'Bus', 'Train', 'Mixed'] },
    { name: 'pace', type: 'select', required: true, options: ['Relaxed', 'Balanced', 'Fast-paced'] },
    { name: 'travellerType', type: 'select', options: ['Family', 'Solo', 'Couple', 'Friends / group'] },
    { name: 'accessibilityNotes', type: 'textarea' },
    {
      name: 'interests',
      type: 'select',
      hasMany: true,
      options: ['Nature', 'History', 'Culture & heritage', 'Adventure', 'Beaches', 'Wildlife', 'Spirituality', 'Food', 'Shopping', 'Hidden gems'],
    },
    {
      name: 'dayPlans',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        { name: 'day', type: 'number', required: true },
        { name: 'title', type: 'text', required: true },
        { name: 'attractions', type: 'relationship', relationTo: 'attractions', hasMany: true },
        { name: 'schedule', type: 'textarea', required: true },
        { name: 'foodStop', type: 'text' },
        { name: 'stayArea', type: 'text' },
        { name: 'distanceKm', type: 'number', min: 0 },
        { name: 'travelMinutes', type: 'number', min: 0 },
      ],
    },
    {
      name: 'estimatedCosts',
      type: 'group',
      fields: [
        { name: 'transport', type: 'number', min: 0 },
        { name: 'accommodation', type: 'number', min: 0 },
        { name: 'food', type: 'number', min: 0 },
        { name: 'entryFees', type: 'number', min: 0 },
        { name: 'total', type: 'number', min: 0 },
      ],
    },
  ],
}
