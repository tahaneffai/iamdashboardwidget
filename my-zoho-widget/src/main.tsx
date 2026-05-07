import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { installZohoMock } from './mocks/zohoSDK.mock'
import './index.css'

// Install mock BEFORE anything imports zohoService
installZohoMock()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
