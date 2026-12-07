// Danly Dela Cruz, danlydelacruz@gmail.com
// Step 1: entry point. React renders <App /> into the #root div of index.html.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
