import { getPayload } from 'payload'
import config from '@payload-config'

export const GET = async () => {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const home = await payload.find({
    collection: 'home',
   
  })

  const doc = home.docs?.[0]

  const bannerSection = doc?.bannerSection || {}
  const destinationSection = doc?.destinationSection || {}
  const welcomeSection = doc?.welcomeSection
  const categorySection = doc?.categorySection
  const gallerySection = doc?.gallerySection
  const youtubeSection = doc?.youtubeSection
  const travelPackagesSection = doc?.travelPackagesSection

  return Response.json({
    bannerSection,
    destinationSection,
    welcomeSection,
    categorySection,
    gallerySection,
    youtubeSection,
    travelPackagesSection
  })

  
}
