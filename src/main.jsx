import { ViteReactSSG } from 'vite-react-ssg'
import './tailwind.css'
import { routes } from './routes.jsx'
import { applyStoredTheme } from './components/theme.js'

export const createRoot = ViteReactSSG({ routes }, ({ isClient }) => {
  if (isClient) applyStoredTheme()
})
