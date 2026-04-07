import { Box, Button, Container, Stack, Typography } from '@mui/material'
import { marketingImages } from '@/pages/marketing/stitchMarketingAssets'
import { stitchColors } from '@/theme/stitchTokens'

export function MarketingHero() {
  return (
    <Box
      component="header"
      id="top"
      sx={{
        pt: { xs: 14, md: 18 },
        pb: { xs: 8, md: 12 },
        px: { xs: 2, sm: 3 },
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gap: { xs: 6, md: 8 },
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            alignItems: 'center',
          }}
        >
          <Box>
            <Stack spacing={3}>
              <Typography
                variant="overline"
                sx={{
                  color: stitchColors.secondary,
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                }}
              >
                Refined Hospitality
              </Typography>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.5rem', sm: '3.25rem', md: '4.25rem' },
                  fontWeight: 800,
                  lineHeight: 1.1,
                  color: stitchColors.primary,
                }}
              >
                RSVP-First. Fast. Fluid. For Your Most Important Moments.
              </Typography>
              <Typography
                variant="h6"
                component="p"
                sx={{
                  fontWeight: 400,
                  color: stitchColors.on_surface_variant,
                  maxWidth: 520,
                  lineHeight: 1.7,
                }}
              >
                The premium event management experience for the modern host. Create, track, and manage your guest experience with
                unparalleled elegance.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ pt: 1 }}>
                <Button
                  component="a"
                  href="mailto:hello@rsvpto.it?subject=Get%20Started%20Free"
                  variant="contained"
                  size="large"
                  sx={{ px: 4, py: 2, borderRadius: 3, fontWeight: 700, fontSize: '1.05rem' }}
                >
                  Get Started Free
                </Button>
                <Button
                  component="a"
                  href="#how-it-works"
                  size="large"
                  sx={{
                    px: 4,
                    py: 2,
                    borderRadius: 3,
                    fontWeight: 700,
                    fontSize: '1.05rem',
                    bgcolor: stitchColors.surface_container_high,
                    color: stitchColors.on_surface,
                    '&:hover': { bgcolor: stitchColors.surface_container_highest },
                  }}
                >
                  Watch Demo
                </Button>
              </Stack>
            </Stack>
          </Box>
          <Box>
            <Box sx={{ position: 'relative' }}>
              <Box
                sx={{
                  position: 'absolute',
                  inset: -16,
                  borderRadius: '2rem',
                  bgcolor: `${stitchColors.primary_container}14`,
                  transform: 'rotate(-2deg)',
                  zIndex: 0,
                }}
              />
              <Box
                sx={{
                  position: 'relative',
                  borderRadius: 4,
                  overflow: 'hidden',
                  boxShadow: '0 25px 50px rgba(28, 28, 25, 0.12)',
                  zIndex: 1,
                }}
              >
                <Box
                  component="img"
                  src={marketingImages.hero}
                  alt="Elegant garden party table setting with crystal glasses, white linen, and green foliage"
                  sx={{
                    width: '100%',
                    height: { xs: 360, md: 500 },
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </Box>
              <Box
                sx={{
                  position: 'absolute',
                  left: { xs: 8, md: -32 },
                  bottom: { xs: -24, md: -32 },
                  maxWidth: 280,
                  p: 3,
                  borderRadius: 4,
                  bgcolor: stitchColors.surface_container_lowest,
                  boxShadow: '0 20px 40px rgba(28, 28, 25, 0.08)',
                  border: `1px solid ${stitchColors.outline_variant}33`,
                  zIndex: 2,
                }}
              >
                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.5 }}>
                  <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: stitchColors.secondary }} />
                  <Typography variant="caption" sx={{ fontWeight: 700, letterSpacing: '0.12em', color: stitchColors.on_surface_variant }}>
                    LIVE UPDATE
                  </Typography>
                </Stack>
                <Typography variant="h6" sx={{ fontFamily: '"Newsreader", serif', fontStyle: 'italic', color: stitchColors.primary }}>
                  &ldquo;14 new confirmations for your Gala Dinner in the last hour.&rdquo;
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}
