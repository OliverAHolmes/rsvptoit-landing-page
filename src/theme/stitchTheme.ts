import { createTheme } from '@mui/material/styles'
import { stitchColors } from './stitchTokens'

const newsreader = '"Newsreader", "Georgia", serif'
const manrope = '"Manrope", "Helvetica Neue", Arial, sans-serif'

/** Stitch `ROUND_FOUR` → comfortable card/button radius (editorial spec uses xl ~12px). */
const radiusMd = 12
const radiusLg = 16

export function createStitchTheme() {
  return createTheme({
    palette: {
      mode: 'light',
      primary: {
        main: stitchColors.primary,
        light: stitchColors.primary_container,
        dark: stitchColors.on_primary_fixed,
        contrastText: stitchColors.on_primary,
      },
      secondary: {
        main: stitchColors.secondary,
        light: stitchColors.secondary_fixed_dim,
        dark: stitchColors.on_secondary_container,
        contrastText: stitchColors.on_secondary,
      },
      error: {
        main: stitchColors.error,
        contrastText: stitchColors.on_error,
      },
      background: {
        default: stitchColors.background,
        paper: stitchColors.surface_container_lowest,
      },
      text: {
        primary: stitchColors.on_background,
        secondary: stitchColors.on_surface_variant,
      },
      divider: `${stitchColors.outline}33`,
    },
    shape: {
      borderRadius: radiusMd,
    },
    typography: {
      fontFamily: manrope,
      h1: { fontFamily: newsreader, fontWeight: 600, letterSpacing: '-0.02em' },
      h2: { fontFamily: newsreader, fontWeight: 600, letterSpacing: '-0.02em' },
      h3: { fontFamily: newsreader, fontWeight: 600 },
      h4: { fontFamily: newsreader, fontWeight: 600 },
      h5: { fontFamily: newsreader, fontWeight: 600 },
      h6: { fontFamily: newsreader, fontWeight: 600 },
      subtitle1: { fontFamily: manrope, fontWeight: 600 },
      subtitle2: { fontFamily: manrope, fontWeight: 600 },
      button: { fontFamily: manrope, fontWeight: 600, textTransform: 'none' },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: stitchColors.background,
          },
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            borderRadius: radiusLg,
            paddingInline: 22,
            paddingBlock: 12,
          },
          containedPrimary: {
            background: `linear-gradient(180deg, ${stitchColors.primary} 0%, ${stitchColors.primary_container} 100%)`,
          },
          outlined: {
            borderColor: `${stitchColors.outline}33`,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
          rounded: {
            borderRadius: radiusLg,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: radiusLg,
            boxShadow: '0 24px 48px rgba(28, 28, 25, 0.06)',
            backgroundColor: stitchColors.surface_container_lowest,
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          variant: 'outlined',
        },
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              backgroundColor: stitchColors.surface_container_low,
              borderRadius: radiusMd,
            },
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: `${stitchColors.surface_container_low}ee`,
            backdropFilter: 'blur(12px)',
            color: stitchColors.on_surface,
            boxShadow: 'none',
            borderBottom: `1px solid ${stitchColors.outline}33`,
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundColor: stitchColors.surface_container_low,
            borderRight: 'none',
          },
        },
      },
    },
  })
}
