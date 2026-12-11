import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="top-nav">
    <NavLink to="/">
        Whoami
    </NavLink>

    <NavLink to="/projects">
        Projects
    </NavLink>

    <NavLink to="/blog">
        Blog
    </NavLink>
</nav>
  )
}

export default Navbar
