import { Box } from '@mui/material'
import { MarketingHero } from '@/pages/marketing/MarketingHero'
import { MarketingNav } from '@/pages/marketing/MarketingNav'
import {
  MarketingBento,
  MarketingFaq,
  MarketingFooter,
  MarketingHowItWorks,
  MarketingPricing,
  MarketingTestimonial,
} from '@/pages/marketing/MarketingRest'
import { stitchColors } from '@/theme/stitchTokens'

export function MarketingPage() {
  return (
    <Box component="article" sx={{ minHeight: '100vh', bgcolor: stitchColors.background }}>
      <MarketingNav />
      <MarketingHero />
      <MarketingBento />
      <MarketingHowItWorks />
      <MarketingTestimonial />
      <MarketingPricing />
      <MarketingFaq />
      <MarketingFooter />
    </Box>
  )
}
