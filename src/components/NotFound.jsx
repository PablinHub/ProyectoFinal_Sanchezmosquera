import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section id="notfound" className="hero">
      <div className="container">
        <div className="card-glass text-center">
          <h1 className="hero-title">404</h1>

          <p className="hero-subtitle mb-4">
            Ups… esa página no existe o la ruta está mal escrita.
          </p>

          <Link className="btn btn-warning" to="/">
            Volver al inicio
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
