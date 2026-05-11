// MUI Imports
import type { Theme } from '@mui/material/styles'

// Util Imports
import { menuClasses, verticalNavClasses } from '@menu/utils/menuClasses'

const navigationCustomStyles = (theme: Theme) => {
  return {
    color: 'var(--mui-palette-text-primary)',
    zIndex: 'var(--drawer-z-index) !important',
    [`& .${verticalNavClasses.bgColorContainer}`]: {
      backgroundColor: 'var(--mui-palette-background-default)',
      borderInlineEnd: '1px solid rgba(20, 184, 166, 0.1)'
    },
    [`& .${verticalNavClasses.header}`]: {
      paddingBlock: theme.spacing(4.5),
      paddingInline: theme.spacing(5, 4)
    },
    [`& .${verticalNavClasses.container}`]: {
      transition: 'none',
      borderColor: 'transparent',
      [`& .${verticalNavClasses.toggled}`]: {
        boxShadow: '4px 0 24px rgba(0,0,0,0.15)'
      }
    },
    [`& .${menuClasses.root}`]: {
      paddingBlockStart: theme.spacing(1),
      paddingBlockEnd: theme.spacing(2),
      paddingInlineEnd: theme.spacing(3)
    },
    [`& .${verticalNavClasses.backdrop}`]: {
      backgroundColor: 'var(--backdrop-color)'
    }
  }
}

export default navigationCustomStyles
