import { StrictMode } from 'react'
import { ReactDOM,createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
// import SearchBar from './components/header/search.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
    {/* <SearchBar/> */}
  </BrowserRouter>,
)
