import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import { ThemeProvider } from './context/ThemeContext'
import { SiteConfigProvider } from './context/SiteConfigContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HashRouter>
      <ThemeProvider>
        <SiteConfigProvider>
          <App />
        </SiteConfigProvider>
      </ThemeProvider>
    </HashRouter>
  </React.StrictMode>,
)
