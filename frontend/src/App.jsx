import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Sidebar from './components/Sidebar.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Weather from './components/Weather.jsx'
import ContactForm from './components/ContactForm.jsx'

function App() {
  return (
    <>  
    <Sidebar />
    <main>
      <div className="content-container">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </div>
      <Weather />
      <ContactForm />
      <Footer />
    </main>
    </>
  )
}

export default App