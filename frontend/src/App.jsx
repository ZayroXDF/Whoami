import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Sidebar from './components/Sidebar.jsx'
import Navbar from './components/Navbar.jsx'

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
    </main>
    </>
  )
}

export default App