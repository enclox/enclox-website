import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Privacy from './Privacy.jsx'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Privacy />
  </StrictMode>,
)
