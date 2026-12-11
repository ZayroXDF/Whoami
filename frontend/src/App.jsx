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
import Beheer, { BeheerLayout } from './pages/beheer/Beheer.jsx'
import ContentList from './pages/beheer/ContentList.jsx'
import ContentEdit from './pages/beheer/ContentEdit.jsx'
import NotFound from './pages/NotFound.jsx'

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

          {/* Alle beheerroutes vallen onder dezelfde rollencontrole. */}
          <Route element={<ProtectedRoute editorOnly={true}><BeheerLayout /></ProtectedRoute>}>
              <Route path="/beheer" element={<Beheer />} />
              <Route path="/beheer/projects" element={<ContentList key="projects" type="projects" />} />
              <Route path="/beheer/projects/nieuw" element={<ContentEdit type="projects" />} />
              <Route path="/beheer/projects/:id/bewerken" element={<ContentEdit type="projects" />} />
              <Route path="/beheer/blog" element={<ContentList key="blog" type="blog" />} />
              <Route path="/beheer/blog/nieuw" element={<ContentEdit type="blog" />} />
              <Route path="/beheer/blog/:id/bewerken" element={<ContentEdit type="blog" />} />
          </Route>
          <Route path="*" element={<NotFound />} />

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