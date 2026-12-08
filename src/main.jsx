// Danly Dela Cruz, danlydelacruz@gmail.com
// Entry point: BrowserRouter wraps the whole app so every component can use routing.
// CHANGED FROM BOOTSTRAP: the old site had 3 separate HTML files. Now there is ONE index.html with an
// empty <div id="root">, and React fills it with the whole app from this file.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.jsx'
// Importing the CSS here lets Vite + Tailwind build it into the page (no <link> tags to Bootstrap's CDN anymore)
import './index.css'

// createRoot() connects React to the <div id="root"> in index.html.
// StrictMode only runs in development: it double-checks components to warn about mistakes.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
