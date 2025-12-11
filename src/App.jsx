import SearchBar from './components/header/search.jsx'
import Logo from './components/header/logo.jsx'
import NavMenu from './components/header/navMenu.jsx'
import Links from './components/footer/links.jsx'
import FooterNote from './components/footer/footerNote.jsx'
import Page from './components/body/page.jsx'
import { Routes, Route, Link } from 'react-router-dom'
import About from './pages/about.jsx'
import Contact from './pages/contact.jsx'
import Home from './pages/home.jsx'
import Profile from './pages/dashboard/profile.jsx'
import Settings from './pages/dashboard/settings.jsx'
import './App.css'

function App() {

  return (
    <div>
      <header className="w-[100vw] flex item-center justify-center p-2.5 border-[#21242c29] border-1">
        <SearchBar />
        <Logo />
        <NavMenu />
      </header>
      <Page />
      <footer className='bg-[#0b2149] p-3'>
        <Links />
        <FooterNote />
      </footer>

      {/* <nav>
        <Link to="/">Home</Link>
        <Link to="/about">Aoubt</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes> */}

      {/* <nav>
        <Link to="/">Home</Link>
        <Link to="dashboard/">Dashoard</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="dashboard" element={<DashboardLayout />}>
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes> */}
    </div>
  )
}

export default App
