import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import CssBaseline from '@mui/material/CssBaseline'
import { Experimental_CssVarsProvider as CssVarsProvider } from '@mui/material/styles'
import theme from './theme.js'
import { BrowserRouter } from 'react-router-dom'
import DataProvider from './context/DataProvider.jsx'
import AuthProvider from './context/AuthProvider.jsx'
// Ignore the previously saved light/system preference.
try {
  localStorage.setItem('mui-mode', 'dark')
} catch {
  // CssVarsProvider uses defaultMode when browser storage is unavailable.
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CssVarsProvider theme={theme} defaultMode="dark">
      <CssBaseline />
      <BrowserRouter>
        <AuthProvider>
          <DataProvider>
            <App />
          </DataProvider>
        </AuthProvider>
      </BrowserRouter>
    </CssVarsProvider>
  </React.StrictMode>
)
