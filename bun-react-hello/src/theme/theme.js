import { extendTheme } from '@chakra-ui/react'

// Define Apple-inspired color palette
const colors = {
  brand: {
    50: '#EBF5FF',
    100: '#DBEAFE',
    200: '#BFDBFE',
    300: '#93C5FD',
    400: '#60A5FA',
    500: '#007AFF', // Apple blue
    600: '#0066CC',
    700: '#004C99',
    800: '#003366',
    900: '#001A33',
  },
  gray: {
    25: '#FBFBFD',
    50: '#F9F9FB',
    100: '#F2F2F7',
    200: '#E5E5EA',
    300: '#D1D1D6',
    400: '#C7C7CC',
    500: '#AEAEB2',
    600: '#8E8E93',
    700: '#636366',
    800: '#48484A',
    900: '#1C1C1E',
  }
}


const components = {
  Button: {
    baseStyle: {
      borderRadius: '12px',
      fontWeight: '590',
      _focus: {
        boxShadow: '0 0 0 4px rgba(0, 122, 255, 0.15)',
      },
    },
    variants: {
      solid: {
        bg: 'brand.500',
        color: 'white',
        _hover: {
          bg: 'brand.600',
          transform: 'translateY(-0.5px)',
          boxShadow: '0 4px 20px rgba(0, 122, 255, 0.25)',
          _disabled: {
            bg: 'brand.500',
            transform: 'none',
            boxShadow: 'none',
          },
        },
        _active: {
          transform: 'translateY(0)',
          boxShadow: '0 2px 10px rgba(0, 122, 255, 0.2)',
        },
        transition: 'all 0.15s cubic-bezier(0.4, 0.0, 0.2, 1)',
      },
      outline: {
        borderColor: 'transparent',
        bg: 'gray.100',
        color: 'gray.800',
        _hover: {
          bg: 'gray.200',
          borderColor: 'transparent',
          transform: 'translateY(-0.5px)',
          boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)',
        },
        _active: {
          transform: 'translateY(0)',
          bg: 'gray.300',
        },
        transition: 'all 0.15s cubic-bezier(0.4, 0.0, 0.2, 1)',
      },
    },
    sizes: {
      lg: {
        h: '48px',
        px: '24px',
        fontSize: '15px',
      },
      md: {
        h: '44px',
        px: '20px',
        fontSize: '13px',
      },
    },
  },
  Card: {
    baseStyle: {
      container: {
        borderRadius: '16px',
        border: 'none',
        bg: 'white',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06)',
        backdropFilter: 'blur(20px)',
        _hover: {
          boxShadow: '0 4px 25px rgba(0, 0, 0, 0.08), 0 2px 10px rgba(0, 0, 0, 0.06)',
          transform: 'translateY(-1px)',
        },
        transition: 'all 0.2s cubic-bezier(0.4, 0.0, 0.2, 1)',
      },
    },
  },
  Input: {
    variants: {
      outline: {
        field: {
          borderRadius: '12px',
          border: 'none',
          bg: 'gray.100',
          color: 'gray.900',
          fontSize: '15px',
          _hover: {
            bg: 'gray.200',
          },
          _focus: {
            bg: 'white',
            boxShadow: '0 0 0 3px rgba(0, 122, 255, 0.15), 0 2px 8px rgba(0, 0, 0, 0.08)',
            borderColor: 'transparent',
          },
          _placeholder: {
            color: 'gray.500',
            fontWeight: '300',
          },
          transition: 'all 0.15s cubic-bezier(0.4, 0.0, 0.2, 1)',
        },
      },
    },
    sizes: {
      lg: {
        field: {
          h: '48px',
          px: '16px',
        },
      },
    },
  },
  Alert: {
    variants: {
      subtle: {
        container: {
          borderRadius: '12px',
          border: 'none',
          backdropFilter: 'blur(20px)',
        },
      },
    },
  },
  Badge: {
    baseStyle: {
      borderRadius: '8px',
      fontWeight: '490',
      fontSize: '12px',
      px: '8px',
      py: '4px',
    },
  },
  Stat: {
    baseStyle: {
      label: {
        fontWeight: '590',
        fontSize: '13px',
        color: 'gray.600',
      },
      number: {
        fontWeight: '600',
        fontSize: '28px',
        color: 'gray.900',
        fontVariantNumeric: 'tabular-nums',
      },
      helpText: {
        fontWeight: '400',
        fontSize: '12px',
      },
    },
  },
}

// Global styles - Apple aesthetic
const styles = {
  global: {
    html: {
      scrollBehavior: 'smooth',
    },
    body: {
      bg: 'gray.25',
      color: 'gray.900',
      fontSize: '15px',
      lineHeight: '1.47',
      fontWeight: '300',
      letterSpacing: '-0.022em',
    },
    '*': {
      borderColor: 'transparent !important',
    },
    // Apple-style text rendering
    'h1, h2, h3, h4, h5, h6': {
      fontWeight: '600',
      letterSpacing: '-0.025em',
      lineHeight: '1.2',
    },
    'p, span, div': {
      letterSpacing: '-0.016em',
    },
  },
}

// Font configuration - Apple system fonts
const fonts = {
  heading: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', system-ui, sans-serif",
  body: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', system-ui, sans-serif",
}

const theme = extendTheme({
  colors,
  components,
  styles,
  fonts,
  config: {
    initialColorMode: 'light',
    useSystemColorMode: false,
  },
})

export default theme