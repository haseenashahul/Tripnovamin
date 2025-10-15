import { CollectionConfig } from 'payload'

export const GalleryCategory: CollectionConfig = {
  slug: 'gallery-category',
  admin:{
    useAsTitle:'name'
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
    },
  ],
}
