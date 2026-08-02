import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import ApiServicesProvider from './services/ApiServicesProvider.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ApiServicesProvider>
      <App />
    </ApiServicesProvider>
  </StrictMode>,
)
