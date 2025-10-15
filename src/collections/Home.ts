import type { CollectionConfig } from 'payload'
import { ColorPickerField } from '../components/ColorPickerField'

const iconOptions = [
  { label: 'Beach', value: 'faWater' },
  { label: 'Mountain', value: 'faMountain' },
  { label: 'City', value: 'faCity' },
  { label: 'Forest', value: 'faTree' },
  { label: 'Adventure', value: 'faCompass' },
  { label: 'Luxury', value: 'faPlane' },
]

export const Home: CollectionConfig = {
  slug: 'home',
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'group',
      name: 'bannerSection',
      label: 'Banner Section',
      fields: [
        {
          name: 'banners',
          type: 'array',
          label: 'Home Banners',
          fields: [
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              required: true,
            },
            {
              name: 'title',
              type: 'text',
              required: true,
            },
            {
              name: 'subtitle',
              type: 'text',
              required: true,
            },
            {
              name: 'overlay',
              type: 'text',
              required: true,
            },
          ],
        },
        {
          name: 'titleSubtitleColor',
          type: 'text',
          label: 'Title & Subtitle Color',
          defaultValue: '#ffffff',
          admin: {
            components: {
              Field: ColorPickerField as any,
            },
          },
        },
        {
          name: 'overlayColor',
          type: 'text',
          label: 'Overlay Color',
          defaultValue: '#ffff00',
          admin: {
            components: {
              Field: ColorPickerField,
            },
          },
        },
      ],
    },

    {
      type: 'group',
      name: 'welcomeSection',
      label: 'Welcome Section',
      fields: [
        {
          name: 'logo',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'subtitle',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'text',
          required: true,
        },
        {
          name: 'gradientColor1',
          type: 'text',
          label: 'Gradient Color 1',
          defaultValue: '#f5b033',
          admin: {
            components: {
              Field: ColorPickerField as any,
            },
          },
        },
        {
          name: 'gradientColor2',
          type: 'text',
          label: 'Gradient Color 2',
          defaultValue: '#2bbdb7',
          admin: {
            components: {
              Field: ColorPickerField,
            },
          },
        },
        {
          name: 'divColor',
          type: 'text',
          label: 'Div Color',
          defaultValue: '#1c1b2a',
          admin: {
            components: {
              Field: ColorPickerField,
            },
          },
        },
        {
          name: 'textColor',
          type: 'text',
          label: 'Text Color',
          defaultValue: '#ffffff',
          admin: {
            components: {
              Field: ColorPickerField,
            },
          },
        },
      ],
    },

    {
      type: 'group',
      name: 'destinationSection',
      label: 'Destination Section',
      fields: [
        {
          name: 'gridColumns',
          type: 'number',
          label: 'Number of columns in grid',
          defaultValue: 3, // default to 3 columns
          min: 1,
          max: 6,
          required: true,
        },
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'subtitle',
          type: 'text',
          required: true,
        },
        {
          name: 'destinations',
          type: 'array',
          fields: [
            {
              name: 'name',
              type: 'text',
              required: true,
            },
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              required: true,
            },
            {
              name: 'rating',
              type: 'number',
              required: true,
            },
            {
              name: 'price',
              type: 'number',
              required: true,
            },
            {
              name: 'description',
              type: 'text',
              required: true,
            },
          ],
        },
      ],
    },

    {
      type: 'group',
      name: 'categorySection',
      label: 'Category Section',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'subtitle',
          type: 'text',
          required: true,
        },
        {
          name: 'categories',
          type: 'array',
          fields: [
            {
              name: 'name',
              type: 'text',
              required: true,
            },
            {
              name: 'description',
              type: 'text',
              required: true,
            },
            {
              name:'icon',
              type:'select',
              options:iconOptions,
              required:true
            },
            {
              name:'bgColor',
              type:'text',
              defaultValue:'#2bbdb7',
              admin:{
                components:{
                  Field:ColorPickerField as any
                }
              }
            },
          ],
        },
        {
          name: 'gridColumns',
          type: 'number',
          label: 'Number of columns in grid',
          defaultValue: 6, // default to 3 columns
          min: 1,
          max: 10,
          required: true,
        }
      ],
    },
    
    {
      type: "group",
      name: "travelPackagesSection",
      label: "Travel Packages Section",
      fields: [
        {
          name: "title",
          type: "text",
          required: true,
        },
        {
          name: "subtitle",
          type: "text",
          required: true,
        },
        {
          name: "packages",
          type: "array",
          fields: [
            {
                name: 'title',
                type: 'text',
                required: true,
            },
            {
                name: 'category',
                type: 'relationship',
                relationTo: 'gallery-category',
                required: true,
            },
            {
                name: 'image',
                type: 'upload',
                relationTo: 'media',
                required: true,
            },
            {
                name: 'originalPrice',
                type: 'number',
                required: true,
            },
            {
                name: 'discountedPrice',
                type: 'number',
                required: true,
            },
            {
                name: 'rating',
                type: 'number',
                required: true,
            },
            {
                name: 'reviews',
                type: 'number',
                required: true,
            },
            {
                name: 'duration',
                type: 'text',
                required: true,
            },
            {
                name: 'groupSize',
                type: 'text',
                required: true,
            },
            {
                name: 'isPopular',
                type: 'checkbox',
                
            },
            {
                name: 'isFavorite',
                type: 'checkbox',
                
            }
            
        ]
        },
        
      ],
    },

    {
      type: "group",
      name: "youtubeSection",
      label: "Youtube Video Section",
      fields: [
        {
          name: "title",
          type: "text",
          required: true,
        },
        {
          name: "subtitle",
          type: "text",
          required: true,
        },
        {
          name: "videoUrl",
          type: "text",
          required: true,
        },
        {
          name: "videoTitle",
          type: "text",
          required: true,
        },
        {
          name: "videoDescription",
          type: "text",
          required: true,
        },
        {
          name:"videos",
          label: "Number of Videos",
          type: "text",
          required: true,     
          
        },
        {
          name:"subscribers",
          label: "Number of subscribers",
          type: "text",
          required: true,
        },
        {
          name:"views",
          label: "Number of views",
          type: "text",
          required: true,
        }
      ],  
    },

    {
      type: "group",
      name: "gallerySection",
      label: "Gallery Section",
      fields: [
        {
          name: "title",
          type: "text",
          required: true,
        },
        {
          name: "subtitle",
          type: "text",
          required: true,
        },
        {
          name: "images",
          type: "array",
          label: "Gallery Images",
          fields: [
            {
              name: "image",
              type: "upload",
              relationTo: "media",
              required: true,
            },
            {
              name: "title",
              type: "text",
              required: true,
            },
            {
              name: "location",
              type: "text",
              required: true,
            },
            {
              name: "category",
              type: "relationship",
              relationTo: "gallery-category",
              required: true,
              hasMany: false,
             
            },
          ],
        },
      ],
    },

    
    
    

  ],
}
