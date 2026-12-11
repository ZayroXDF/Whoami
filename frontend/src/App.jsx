import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Sidebar from './components/Sidebar.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Weather from './components/Weather.jsx'
import ContactForm from './components/ContactForm.jsx'
import Projects from './pages/Projects.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import Blog from './pages/Blog.jsx'
import BlogDetail from './pages/BlogDetail.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

function App() {

  /* HUIDIGE PAGINA
     Controleert welke route momenteel actief is. */
  const location = useLocation();

  /* HOMEPAGINA CONTROLEREN
     Geeft true terug wanneer de gebruiker op de homepage is. */
  const isHome = location.pathname === "/";

  return (
    <>
      <Sidebar />

      <main>
        <div className="content-container">

          <Navbar />

          {/* PAGINAROUTES */}
          <Routes>

          {/* OPENBARE PAGINA'S */}
          <Route path="/" element={<Home />} />

          <Route path="/projects" element={<Projects />} />

          <Route path="/projects/:id" element={<ProjectDetail />} />

          <Route path="/blog" element={<Blog />} />

          <Route path="/blog/:id" element={<BlogDetail />} />

          {/* AUTHENTICATIEPAGINA'S */}
          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          {/* BEVEILIGDE BEHEERPAGINA */}
          <Route
              path="/beheer"
              element={
                  <ProtectedRoute editorOnly={true}>
                      <section className="page-intro">

                          <h1>Beheer</h1>

                          <p>
                              Hier kun je projecten en blogberichten beheren.
                          </p>

                      </section>
                  </ProtectedRoute>
              }
          />

      </Routes>

        </div>

        {/* HOMEPAGINA COMPONENTEN
            Worden uitsluitend op de homepage weergegeven. */}
        {isHome && (
          <>
            <Weather />
            <ContactForm />
          </>
        )}

        <Footer />

      </main>
    </>
  )
}

export default App