const Contact = () => {
  return (
    <section id="contact" className="hero">
      <div className="container">
        <div className="card-glass text-center">

          <h1 className="hero-title">
            Contáctanos
          </h1>

          <p className="hero-subtitle mb-4">
            ¿Quieres integrar entornos VR en tu empresa o institución?
            Escríbenos y te asesoramos.
          </p>

          <form className="mt-3">
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Nombre"
              />
            </div>

            <div className="mb-3">
              <input
                type="email"
                className="form-control"
                placeholder="Correo electrónico"
              />
            </div>

            <div className="mb-3">
              <textarea
                className="form-control"
                rows="4"
                placeholder="Mensaje"
              ></textarea>
            </div>

            <button className="btn btn-warning w-100">
              Enviar mensaje
            </button>
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;
