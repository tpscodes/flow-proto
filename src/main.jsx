import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { FluentProvider } from '@fluentui/react-components'
import { flowTheme } from './theme.js'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FluentProvider theme={flowTheme}>
      <App />
    </FluentProvider>
  </StrictMode>,
)