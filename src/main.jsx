import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Usercontext from './context/Usercontext.jsx'
import { Provider } from 'react-redux'
import { store } from './redux/store.js'
import { BrowserRouter } from "react-router-dom";


createRoot(document.getElementById('root')).render(

  <Provider store={store}>
  <Usercontext>
    <BrowserRouter>
    <App />
    </BrowserRouter>
    
  </Usercontext>
  </Provider>
  

)
