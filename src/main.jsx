import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import {Provider} from 'react-redux' // provider connects redux with react
import {store} from './app/store.js' // importing store

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <Provider store = {store}> {/* wrapping app inside provider */}
      <App />
    </Provider>
  </StrictMode>,
)


