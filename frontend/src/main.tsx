import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Roboto Flex (weight + optical size), served from our own origin: no font request reaches Google.
import '@fontsource-variable/roboto-flex/opsz.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
