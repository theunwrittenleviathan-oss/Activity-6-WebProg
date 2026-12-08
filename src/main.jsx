// Danly Dela Cruz, danlydelacruz@gmail.com
// Starts the app and puts it inside the empty div in index.html.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.jsx'
import './index.css'

// BrowserRouter lets us switch pages without reloading
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
