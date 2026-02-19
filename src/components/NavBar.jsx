import { Link, NavLink } from "react-router-dom";
import CartWidget from "./CartWidget";


const NavBar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-transparent px-4 py-3">
      <Link className="navbar-brand fw-bold fs-3 glow" to="/">
        HUBS
      </Link>

      <div className="collapse navbar-collapse show">
        <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-3">
          <li className="nav-item">
            <NavLink className="nav-link text-white fw-semibold" to="/">
              Home
            </NavLink>
          </li>
<NavLink className="nav-link text-white fw-semibold" to="/entornos">
  Todos
</NavLink>

          
          <li className="nav-item">
            <NavLink className="nav-link text-white fw-semibold" to="/category/educacion">
              Educación
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link text-white fw-semibold" to="/category/empresas">
              Empresas
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link text-white fw-semibold" to="/category/eventos">
              Eventos
            </NavLink>
          </li>

          <li className="nav-item">
        <NavLink className="nav-link text-white fw-semibold" to="/contacto">
          Contacto
        </NavLink>
          </li>

        </ul>
        <Link to="/cart" className="text-decoration-none">
        <CartWidget />
        </Link>
      </div>
    </nav>
  );
};

export default NavBar;
