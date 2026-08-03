import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import ApiServicesProvider from './providers/ApiServicesProvider.ts'
import LoggerProvider from './providers/LoggerProvider.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LoggerProvider>
      <ApiServicesProvider>
        <App />
      </ApiServicesProvider>
    </LoggerProvider>
  </StrictMode>,
)
