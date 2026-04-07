import MenuIcon from '@mui/icons-material/Menu'
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  Link,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import { useState } from 'react'
import { stitchColors } from '@/theme/stitchTokens'

const navLinks = [
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#showcase', label: 'Showcase' },
]

export function MarketingNav() {
  const theme = useTheme()
  const isMd = useMediaQuery(theme.breakpoints.up('md'))
  const [open, setOpen] = useState(false)

  const linkStyles = {
    fontFamily: '"Newsreader", serif',
    fontStyle: 'italic' as const,
    fontSize: '1.125rem',
    color: `${stitchColors.on_surface}b3`,
    '&:hover': { color: stitchColors.secondary },
  }

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: `${stitchColors.background}cc`,
        backdropFilter: 'blur(12px)',
        borderBottom: `1px solid ${stitchColors.outline}14`,
        boxShadow: '0 4px 24px rgba(28, 28, 25, 0.04)',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ py: 1, gap: 2 }}>
          <Typography
            component="a"
            href="#top"
            variant="h5"
            sx={{
              fontFamily: '"Newsreader", serif',
              fontWeight: 800,
              color: stitchColors.primary,
              textDecoration: 'none',
              letterSpacing: '-0.02em',
              flexShrink: 0,
            }}
          >
            RSVPTO.IT
          </Typography>

          {isMd && (
            <Stack direction="row" spacing={4} sx={{ flex: 1, justifyContent: 'center' }}>
              {navLinks.map((l) => (
                <Link key={l.href} href={l.href} underline="none" sx={linkStyles}>
                  {l.label}
                </Link>
              ))}
            </Stack>
          )}

          {!isMd && <Box sx={{ flex: 1 }} />}

          {isMd ? (
            <Stack direction="row" spacing={1} alignItems="center" sx={{ flexShrink: 0 }}>
              <Button href="mailto:hello@rsvpto.it?subject=Sign%20in" sx={{ color: stitchColors.primary, fontWeight: 600 }}>
                Sign In
              </Button>
              <Button href="mailto:hello@rsvpto.it?subject=Get%20started" variant="contained" sx={{ px: 2.5, borderRadius: 3 }}>
                Get Started
              </Button>
            </Stack>
          ) : (
            <IconButton aria-label="open menu" onClick={() => setOpen(true)} edge="end" sx={{ color: stitchColors.primary }}>
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 280, pt: 2 }}>
          <List>
            {navLinks.map((l) => (
              <ListItemButton key={l.href} component="a" href={l.href} onClick={() => setOpen(false)}>
                <ListItemText primary={l.label} />
              </ListItemButton>
            ))}
            <ListItemButton component="a" href="mailto:hello@rsvpto.it">
              <ListItemText primary="Sign In" />
            </ListItemButton>
            <ListItemButton component="a" href="mailto:hello@rsvpto.it?subject=Get%20started">
              <ListItemText primary="Get Started" />
            </ListItemButton>
          </List>
        </Box>
      </Drawer>
    </AppBar>
  )
}
