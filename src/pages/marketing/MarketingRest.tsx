import AnalyticsOutlinedIcon from '@mui/icons-material/AnalyticsOutlined'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import BrushOutlinedIcon from '@mui/icons-material/BrushOutlined'
import CheckOutlinedIcon from '@mui/icons-material/CheckOutlined'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import FormatQuoteIcon from '@mui/icons-material/FormatQuote'
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined'
import SmartphoneIcon from '@mui/icons-material/Smartphone'
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Container,
  Link,
  Stack,
  Typography,
} from '@mui/material'
import { marketingImages } from '@/pages/marketing/stitchMarketingAssets'
import { stitchColors } from '@/theme/stitchTokens'

const steps = [
  { n: '1', title: 'Create event', body: 'Enter your details and choose your visual palette in under 60 seconds.' },
  { n: '2', title: 'Share link', body: 'Send your personalized RSVP link via text, email, or physical QR cards.' },
  { n: '3', title: 'Track responses', body: 'Watch your guest list populate in real-time with automatic notifications.' },
  { n: '4', title: 'Send reminders', body: 'Keep your event top-of-mind with elegant automated reminder sequences.' },
]

const faqs = [
  {
    q: 'Is my guest list private?',
    a: 'Absolutely. We never sell guest data or use it for marketing. Your guest list is strictly for your event management and is encrypted at rest.',
  },
  {
    q: 'Can I use a custom domain?',
    a: 'Yes, Pro accounts can host their RSVP pages on their own subdomains (e.g., rsvp.yourwedding.com) for a completely seamless brand experience.',
  },
  {
    q: 'Are there guest limits?',
    a: 'Our tiers are designed for different event sizes: Free (25), Plus (150), and Pro (Unlimited). You can always upgrade if your guest list grows.',
  },
  {
    q: 'Do guests need an account?',
    a: 'Never. We believe in friction-free hospitality. Your guests simply click their unique link and respond instantly.',
  },
]

export function MarketingBento() {
  return (
    <Box id="features" component="section" sx={{ py: { xs: 8, md: 10 }, px: { xs: 2, sm: 3 }, bgcolor: stitchColors.surface_container_low, scrollMarginTop: 88 }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', maxWidth: 640, mx: 'auto', mb: 6 }}>
          <Typography variant="h3" sx={{ fontFamily: '"Newsreader", serif', fontStyle: 'italic', color: stitchColors.primary, mb: 2 }}>
            Crafted for Excellence
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
            Every feature is designed to elevate the hosting experience from a chore to a delight.
          </Typography>
        </Box>
        <Box
          sx={{
            display: 'grid',
            gap: 2,
            gridTemplateColumns: { xs: '1fr', md: 'repeat(12, 1fr)' },
          }}
        >
          <Box
            sx={{
              gridColumn: { md: 'span 8' },
              bgcolor: stitchColors.surface_container_lowest,
              borderRadius: '2rem',
              p: { xs: 3, md: 5 },
              boxShadow: '0 4px 24px rgba(28, 28, 25, 0.04)',
            }}
          >
            <SmartphoneIcon sx={{ fontSize: 40, color: stitchColors.secondary, mb: 2 }} />
            <Typography variant="h4" sx={{ fontFamily: '"Newsreader", serif', color: stitchColors.primary, mb: 2 }}>
              Mobile-first speed
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 480, mb: 4, lineHeight: 1.75 }}>
              Respond on the go. Guests can RSVP in two taps without ever downloading an app or creating an account.
            </Typography>
            <Box sx={{ height: 192, borderRadius: 3, overflow: 'hidden', bgcolor: stitchColors.surface_container }}>
              <Box
                component="img"
                src={marketingImages.bentoPhone}
                alt="Smartphone showing RSVP interface"
                sx={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }}
              />
            </Box>
          </Box>
          <Box
            sx={{
              gridColumn: { md: 'span 4' },
              bgcolor: stitchColors.primary,
              color: stitchColors.on_primary,
              borderRadius: '2rem',
              p: { xs: 3, md: 5 },
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <BrushOutlinedIcon sx={{ fontSize: 40, color: stitchColors.primary_fixed_dim, mb: 2 }} aria-hidden />
            <Typography variant="h4" sx={{ fontFamily: '"Newsreader", serif', mb: 2 }}>
              Custom branding
            </Typography>
            <Typography variant="body1" sx={{ color: stitchColors.on_primary_container, lineHeight: 1.75 }}>
              Your event, your identity. Match your digital invitations to your physical theme with surgical precision.
            </Typography>
          </Box>
          <Box
            sx={{
              gridColumn: { md: 'span 4' },
              bgcolor: stitchColors.surface_container_highest,
              borderRadius: '2rem',
              p: { xs: 3, md: 5 },
            }}
          >
            <ShieldOutlinedIcon sx={{ fontSize: 40, color: stitchColors.secondary, mb: 2 }} aria-hidden />
            <Typography variant="h4" sx={{ fontFamily: '"Newsreader", serif', color: stitchColors.primary, mb: 2 }}>
              Guest-only privacy
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.75 }}>
              Encrypted guest lists and private access codes ensure your high-profile moments stay intimate.
            </Typography>
          </Box>
          <Box
            sx={{
              gridColumn: { md: 'span 8' },
              bgcolor: stitchColors.surface_container_lowest,
              borderRadius: '2rem',
              p: { xs: 3, md: 5 },
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              gap: 4,
              alignItems: 'center',
              boxShadow: '0 4px 24px rgba(28, 28, 25, 0.04)',
            }}
          >
            <Box sx={{ flex: 1 }}>
              <AnalyticsOutlinedIcon sx={{ fontSize: 40, color: stitchColors.secondary, mb: 2 }} aria-hidden />
              <Typography variant="h4" sx={{ fontFamily: '"Newsreader", serif', color: stitchColors.primary, mb: 2 }}>
                Easy reporting
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.75 }}>
                Export dietary requirements, guest counts, and check-in status with a single click. Seamlessly hand off to catering.
              </Typography>
            </Box>
            <Box sx={{ width: { xs: '100%', md: '50%' }, minHeight: 200, borderRadius: 3, overflow: 'hidden', bgcolor: stitchColors.surface_container }}>
              <Box
                component="img"
                src={marketingImages.bentoAnalytics}
                alt="Event analytics preview"
                sx={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(40%)', opacity: 0.75 }}
              />
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export function MarketingHowItWorks() {
  return (
    <Box id="how-it-works" component="section" sx={{ py: { xs: 8, md: 10 }, px: { xs: 2, sm: 3 }, bgcolor: stitchColors.background, scrollMarginTop: 88 }}>
      <Container maxWidth="lg">
        <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'flex-end' }} spacing={4} sx={{ mb: 6 }}>
          <Box sx={{ maxWidth: 520 }}>
            <Typography variant="h3" sx={{ fontFamily: '"Newsreader", serif', fontStyle: 'italic', color: stitchColors.primary, mb: 2 }}>
              Simplicity by Design
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem', lineHeight: 1.75 }}>
              We stripped away the noise. No complex dashboards—just a clear path to a successful event.
            </Typography>
          </Box>
          <Button
            component="a"
            href="mailto:hello@rsvpto.it?subject=First%20event"
            variant="contained"
            color="secondary"
            size="large"
            endIcon={<ArrowForwardIcon />}
            sx={{ borderRadius: 3, px: 3, py: 1.5, fontWeight: 700, flexShrink: 0 }}
          >
            Create Your First Event
          </Button>
        </Stack>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(4, 1fr)' },
            gap: 4,
          }}
        >
          {steps.map((s) => (
            <Stack key={s.n} spacing={2}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  bgcolor: stitchColors.primary,
                  color: stitchColors.on_primary,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: '"Newsreader", serif',
                  fontStyle: 'italic',
                  fontWeight: 700,
                  fontSize: '1.25rem',
                }}
              >
                {s.n}
              </Box>
              <Typography variant="h5" sx={{ fontFamily: '"Newsreader", serif', color: stitchColors.primary }}>
                {s.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.75 }}>
                {s.body}
              </Typography>
            </Stack>
          ))}
        </Box>
      </Container>
    </Box>
  )
}

export function MarketingTestimonial() {
  return (
    <Box id="showcase" component="section" sx={{ py: { xs: 8, md: 10 }, px: { xs: 2, sm: 3 }, bgcolor: stitchColors.surface_container, scrollMarginTop: 88 }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: { xs: 6, md: 10 },
            alignItems: 'center',
          }}
        >
          <Box sx={{ position: 'relative' }}>
            <Box
              sx={{
                aspectRatio: '1',
                borderRadius: '3rem',
                overflow: 'hidden',
                boxShadow: '0 25px 50px rgba(28, 28, 25, 0.12)',
                transform: 'rotate(3deg)',
              }}
            >
              <Box
                component="img"
                src={marketingImages.testimonial}
                alt="Professional event planner"
                sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </Box>
            <Box
              sx={{
                display: { xs: 'none', lg: 'flex' },
                position: 'absolute',
                bottom: -40,
                right: -40,
                bgcolor: stitchColors.secondary,
                color: stitchColors.on_secondary,
                p: 4,
                borderRadius: '2.5rem',
                boxShadow: '0 24px 48px rgba(28, 28, 25, 0.15)',
                transform: 'rotate(-6deg)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <FormatQuoteIcon sx={{ fontSize: 56, opacity: 0.4 }} />
            </Box>
          </Box>
          <Stack spacing={3}>
            <Typography variant="overline" sx={{ color: stitchColors.secondary, fontWeight: 700, letterSpacing: '0.2em' }}>
              The Host Community
            </Typography>
            <Typography
              component="blockquote"
              variant="h4"
              sx={{
                fontFamily: '"Newsreader", serif',
                fontStyle: 'italic',
                color: stitchColors.primary,
                lineHeight: 1.35,
                m: 0,
              }}
            >
              &ldquo;RSVPTO.IT transformed how we manage our charity galas. It&apos;s the first tool that feels as premium as the events we&apos;re
              hosting. The interface is breathtakingly simple.&rdquo;
            </Typography>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: stitchColors.primary }}>
                Elena Rodriguez
              </Typography>
              <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: '0.12em', color: stitchColors.on_surface_variant }}>
                Lead Planner, Aurora Foundations
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Container>
    </Box>
  )
}

/** Reference palette for pricing cards (marketing comp) */
const pricing = {
  forest: '#1A3021',
  cream: '#F9F6F3',
  badge: '#8B5E4B',
  charcoal: '#1c1c19',
  mutedOnLight: '#424844',
  white: '#ffffff',
} as const

export function MarketingPricing() {
  const tiers: {
    name: string
    price: string
    unit: string
    highlight: boolean
    badge?: string
    features: string[]
    cta: string
    href: string
  }[] = [
    {
      name: 'Free',
      price: '$0',
      unit: '/event',
      highlight: false,
      features: ['Up to 25 guests', 'Standard branding', 'Real-time notifications'],
      cta: 'Start Free',
      href: 'mailto:hello@rsvpto.it?subject=Free%20tier',
    },
    {
      name: 'Plus',
      price: '$29',
      unit: '/event',
      highlight: true,
      badge: 'Most Popular',
      features: ['Up to 150 guests', 'Custom Color Themes', 'SMS Reminders', 'CSV Exports'],
      cta: 'Select Plus',
      href: 'mailto:hello@rsvpto.it?subject=Plus%20tier',
    },
    {
      name: 'Pro',
      price: '$99',
      unit: '/event',
      highlight: false,
      features: ['Unlimited guests', 'Fully White-labeled', 'Multi-user access', 'Priority Concierge Support'],
      cta: 'Select Pro',
      href: 'mailto:hello@rsvpto.it?subject=Pro%20tier',
    },
  ]

  return (
    <Box id="pricing" component="section" sx={{ py: { xs: 8, md: 10 }, px: { xs: 2, sm: 3 }, bgcolor: stitchColors.background, scrollMarginTop: 88 }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="h3" sx={{ fontFamily: '"Newsreader", serif', fontStyle: 'italic', color: pricing.forest, mb: 2 }}>
            Tailored Access
          </Typography>
          <Typography variant="body1" sx={{ fontSize: '1.1rem', color: pricing.mutedOnLight }}>
            Choose the level of service that suits your celebration.
          </Typography>
        </Box>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: { xs: 2.5, md: 3 },
            alignItems: 'stretch',
          }}
        >
          {tiers.map((t) => (
            <Box
              key={t.name}
              sx={{
                position: 'relative',
                overflow: 'hidden',
                bgcolor: t.highlight ? pricing.forest : pricing.cream,
                color: t.highlight ? pricing.white : pricing.charcoal,
                borderRadius: { xs: '24px', md: '28px' },
                px: { xs: 3, md: 5 },
                py: { xs: 4, md: 5 },
                border: t.highlight ? 'none' : `1px solid ${pricing.forest}14`,
                boxShadow: t.highlight ? '0 24px 48px rgba(26, 48, 33, 0.28)' : 'none',
                zIndex: t.highlight ? 1 : 0,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: { md: t.highlight ? 520 : 500 },
              }}
            >
              {t.badge && (
                <Typography
                  variant="caption"
                  sx={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    bgcolor: pricing.badge,
                    color: pricing.white,
                    px: 2,
                    py: 1,
                    borderTopRightRadius: 12,
                    borderBottomLeftRadius: 12,
                    fontFamily: '"Manrope", sans-serif',
                    fontWeight: 700,
                    fontSize: '0.6rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                  }}
                >
                  {t.badge}
                </Typography>
              )}
              <Box sx={{ pr: t.badge ? 6 : 0 }}>
                <Typography
                  variant="h5"
                  sx={{
                    fontFamily: '"Newsreader", serif',
                    fontWeight: 700,
                    mb: 1,
                    color: t.highlight ? pricing.white : pricing.forest,
                  }}
                >
                  {t.name}
                </Typography>
                <Stack direction="row" alignItems="baseline" spacing={0.75} sx={{ mb: 3 }}>
                  <Typography
                    variant="h3"
                    sx={{
                      fontFamily: '"Newsreader", serif',
                      fontWeight: 700,
                      fontSize: { xs: '2.25rem', md: '2.5rem' },
                      color: t.highlight ? pricing.white : pricing.forest,
                    }}
                  >
                    {t.price}
                  </Typography>
                  <Typography
                    variant="body2"
                    component="span"
                    sx={{
                      color: t.highlight ? 'rgba(255,255,255,0.85)' : pricing.mutedOnLight,
                      fontFamily: '"Manrope", sans-serif',
                      fontSize: '1rem',
                    }}
                  >
                    {t.unit}
                  </Typography>
                </Stack>
                <Stack spacing={1.5}>
                  {t.features.map((f) => (
                    <Stack direction="row" spacing={1.25} key={f} alignItems="flex-start">
                      {t.highlight ? (
                        <CheckOutlinedIcon sx={{ fontSize: 18, mt: 0.15, color: pricing.white }} />
                      ) : (
                        <CheckOutlinedIcon sx={{ fontSize: 18, mt: 0.15, color: pricing.forest }} />
                      )}
                      <Typography
                        variant="body2"
                        sx={{
                          fontFamily: '"Manrope", sans-serif',
                          fontSize: '0.9375rem',
                          color: t.highlight ? pricing.white : pricing.mutedOnLight,
                          lineHeight: 1.55,
                        }}
                      >
                        {f}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Box>
              <Button
                component="a"
                href={t.href}
                fullWidth
                disableElevation
                variant={t.highlight ? 'contained' : 'outlined'}
                sx={{
                  mt: 4,
                  py: 1.75,
                  borderRadius: '999px',
                  fontWeight: 600,
                  fontFamily: '"Manrope", sans-serif',
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  ...(t.highlight
                    ? {
                        backgroundColor: `${pricing.white} !important`,
                        color: `${pricing.forest} !important`,
                        border: 'none',
                        '&:hover': {
                          backgroundColor: '#f0ebe4 !important',
                          color: `${pricing.forest} !important`,
                        },
                      }
                    : {
                        borderColor: pricing.forest,
                        borderWidth: 1,
                        color: pricing.forest,
                        bgcolor: 'transparent',
                        '&:hover': {
                          borderColor: pricing.forest,
                          bgcolor: `${pricing.forest}08`,
                        },
                      }),
                }}
              >
                {t.cta}
              </Button>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  )
}

export function MarketingFaq() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 10 }, px: { xs: 2, sm: 3 }, bgcolor: stitchColors.surface_container_low }}>
      <Container maxWidth="md">
        <Typography variant="h3" sx={{ fontFamily: '"Newsreader", serif', fontStyle: 'italic', color: stitchColors.primary, mb: 4, textAlign: 'center' }}>
          Curious Minds
        </Typography>
        <Stack spacing={2}>
          {faqs.map((item, i) => (
            <Accordion
              key={item.q}
              defaultExpanded={i === 0}
              elevation={0}
              sx={{
                bgcolor: stitchColors.surface_container_lowest,
                borderRadius: '16px !important',
                '&:before': { display: 'none' },
                overflow: 'hidden',
              }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: stitchColors.primary }} />}>
                <Typography sx={{ fontFamily: '"Newsreader", serif', fontWeight: 700, color: stitchColors.primary }}>{item.q}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.75 }}>
                  {item.a}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Stack>
      </Container>
    </Box>
  )
}

export function MarketingFooter() {
  const col = (title: string, links: { label: string; href: string }[]) => (
    <Box>
      <Typography variant="caption" sx={{ fontWeight: 800, letterSpacing: '0.12em', color: stitchColors.secondary, display: 'block', mb: 2 }}>
        {title}
      </Typography>
      <Stack spacing={1.5}>
        {links.map((l) => (
          <Link key={l.label} href={l.href} underline="hover" sx={{ color: `${stitchColors.on_surface}80`, fontSize: '0.9rem' }}>
            {l.label}
          </Link>
        ))}
      </Stack>
    </Box>
  )

  return (
    <Box
      component="footer"
      sx={{
        py: { xs: 6, md: 8 },
        px: { xs: 2, sm: 3 },
        bgcolor: stitchColors.background,
        borderTop: `1px solid ${stitchColors.surface_container}`,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: '2fr 1fr 1fr 1fr' },
            gap: 4,
            mb: 6,
          }}
        >
          <Box sx={{ gridColumn: { xs: 'span 2', md: 'auto' } }}>
            <Typography variant="h5" sx={{ fontFamily: '"Newsreader", serif', color: stitchColors.primary, mb: 2 }}>
              RSVPTO.IT
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 220, lineHeight: 1.7 }}>
              Redefining the digital invitation for the discerning host.
            </Typography>
          </Box>
          {col('Product', [
            { label: 'Features', href: '#features' },
            { label: 'Showcase', href: '#showcase' },
            { label: 'Pricing', href: '#pricing' },
          ])}
          {col('Company', [
            { label: 'About', href: '#' },
            { label: 'Blog', href: '#' },
            { label: 'Careers', href: '#' },
          ])}
          {col('Social', [
            { label: 'Twitter', href: '#' },
            { label: 'LinkedIn', href: '#' },
            { label: 'Instagram', href: '#' },
          ])}
        </Box>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
          sx={{ pt: 4, borderTop: `1px solid ${stitchColors.outline_variant}33` }}
        >
          <Typography variant="caption" sx={{ color: `${stitchColors.on_surface}80`, letterSpacing: '0.08em' }}>
            © {new Date().getFullYear()} RSVPTO.IT. All rights reserved.
          </Typography>
          <Stack direction="row" spacing={3}>
            <Link href="#" sx={{ color: `${stitchColors.on_surface}80`, letterSpacing: '0.06em', fontSize: '0.75rem' }}>
              Privacy Policy
            </Link>
            <Link href="#" sx={{ color: `${stitchColors.on_surface}80`, letterSpacing: '0.06em', fontSize: '0.75rem' }}>
              Terms of Service
            </Link>
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}
