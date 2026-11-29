import "./Apps.css";

const PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.sweetyani.misnotas";

function Apps() {
  return (
    <section className="apps">
      
      <article className="app-card">
        <img
          src="/my-notes.avif"
          alt="Ícono de Mis Notas"
          className="app-icon"
          width="96"
          height="96"
        />

        <div className="app-info">
          <h2>Mis Notas: Tareas y Widget</h2>
          <span className="app-tag">Productividad</span>
          <p>
            Sin cuenta ni registro: abrís y anotás <br />
            Podés acceder a tus notas desde la pantalla de inicio <br /> 
            Elegí tu tema preferido
          </p>
          
          <a
            href={PLAY_URL}
            className="btn-play"
            target="_blank"
            rel="noopener noreferrer"
          >
            Descargar en Google Play
          </a>
        </div>
      </article>

      <p className="apps-pronto">Más apps en camino ...</p>
    </section>
  );
}

export default Apps;