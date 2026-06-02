import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

const chapters = [
  {
    key: 'arrival',
    label: 'Habitaciones',
    overline: 'Entrada visual',
    title: 'La llegada no se lee. Se siente.',
    copy:
      'La primera pantalla abre como una habitación viva: cortinas, montaña, madera y luz. Desde ahí, La Amalia deja de parecer un perfil bonito y empieza a sentirse como un destino.',
    metric: 'Hospedaje boutique',
    image: '/assets/amalia-room-generated.jpg'
  },
  {
    key: 'route',
    label: 'Recorrido',
    overline: 'Arquitectura + naturaleza',
    title: 'Un recorrido que convierte cada rincón en deseo.',
    copy:
      'Pasillos, puertas, jardines, arcos y montaña se mueven en capas. La experiencia guía al visitante por la hacienda antes de pedirle una reserva.',
    metric: 'Venecia, Antioquia',
    image: '/assets/amalia-corridor-generated.jpg'
  },
  {
    key: 'restaurant',
    label: 'Restaurante',
    overline: 'Gastronomía',
    title: 'El plato se vuelve escena.',
    copy:
      'La comida no aparece como foto plana: ingredientes, vapor, hierbas y texturas responden al avance. La mesa se convierte en argumento comercial para restaurante, café y bar.',
    metric: 'Restaurante / Cafe / Bar',
    image: '/assets/amalia-plate-generated.jpg'
  },
  {
    key: 'events',
    label: 'Eventos',
    overline: 'Bodas y celebraciones',
    title: 'La celebración tiene que verse vendida antes de cotizarse.',
    copy:
      'Flores, velos, mesa larga, velas y montaña construyen una escena premium para bodas, cenas privadas, eventos corporativos y experiencias de marca.',
    metric: 'Bodas / Eventos',
    image: '/assets/amalia-event-generated.jpg'
  },
  {
    key: 'system',
    label: 'Solvers',
    overline: 'Operación completa',
    title: 'Detrás del encanto, una operación que responde sola.',
    copy:
      'Reservas por WhatsApp, disponibilidad, eventos, restaurante, clientes, pagos, caja, tareas e inventario quedan conectados. La web no es el producto final; es la puerta de una operación digital.',
    metric: 'Web + sistema a medida',
    image: '/assets/la-amalia-food-events.jpg'
  }
];

const ops = [
  ['WhatsApp', 'Respuesta inmediata para hotel, restaurante y eventos'],
  ['Reservas', 'Habitaciones, mesas, bodas y experiencias en un solo flujo'],
  ['Caja', 'Pagos, abonos, estados y cierres por servicio'],
  ['Clientes', 'Historial, preferencias, seguimiento y recompra'],
  ['Inventario', 'Restaurante, bar, lenceria, insumos y alertas'],
  ['Equipo', 'Tareas, responsables, tiempos y control operativo']
];

function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? clamp(window.scrollY / max) : 0);
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return progress;
}

function App() {
  const progress = useScrollProgress();
  const stageRef = useRef(null);
  const activeIndex = Math.min(chapters.length - 1, Math.floor(progress * chapters.length + 0.08));
  const active = chapters[activeIndex];
  const local = clamp(progress * chapters.length - activeIndex);

  const style = useMemo(
    () => ({
      '--p': progress,
      '--local': local,
      '--scene': activeIndex
    }),
    [progress, local, activeIndex]
  );

  return (
    <main className="app" style={style}>
      <nav className="topbar">
        <div className="brand">
          <span className="leaf">LA</span>
          <span>Hacienda La Amalia</span>
        </div>
        <div className="pill">Propuesta Solvers</div>
      </nav>

      <section className="stage" ref={stageRef}>
        <div className="sceneStack">
          {chapters.map((chapter, index) => (
            <div
              className={`scene scene-${chapter.key} ${index === activeIndex ? 'isActive' : ''}`}
              key={chapter.key}
              style={{
                opacity: index === activeIndex ? 1 : Math.abs(index - activeIndex) === 1 ? 0.22 : 0,
                transform: `scale(${index === activeIndex ? 1.04 + local * 0.035 : 1.08}) translate3d(${(index - activeIndex) * 2}vw, 0, 0)`
              }}
            >
              {chapter.key === 'arrival' ? (
                <video className="sceneMedia" src="/assets/amalia-room-loop.mp4" autoPlay muted loop playsInline poster="/assets/amalia-room-generated.jpg" />
              ) : (
                <img className="sceneMedia" src={chapter.image} alt="" />
              )}
            </div>
          ))}
        </div>

        <div className="depth depthA" />
        <div className="depth depthB" />
        <div className="curtain curtainLeft" />
        <div className="curtain curtainRight" />
        <div className="windLine windOne" />
        <div className="windLine windTwo" />

        <div className="ingredient herbOne" />
        <div className="ingredient herbTwo" />
        <div className="ingredient herbThree" />
        <div className="steam steamOne" />
        <div className="steam steamTwo" />

        <section className="copyPanel">
          <p className="overline">{active.overline}</p>
          <h1>{active.title}</h1>
          <p className="lead">{active.copy}</p>
          <div className="chapterMeta">
            <span>{String(activeIndex + 1).padStart(2, '0')}</span>
            <strong>{active.metric}</strong>
          </div>
        </section>

        <aside className="diagnostic">
          <p>Oportunidad detectada</p>
          <h2>La Amalia ya tiene estética, historia y demanda visual. Falta convertir eso en reserva directa y operación controlada.</h2>
        </aside>

        <div className="phoneFlow" aria-hidden="true">
          <div className="phoneHeader">Reserva entrante</div>
          <div className="chatBubble">Habitacion para aniversario</div>
          <div className="chatBubble alt">Mesa + experiencia gastronomica</div>
          <div className="chatBubble">Cotizacion boda 80 invitados</div>
          <div className="confirm">Asignado al sistema</div>
        </div>

        <div className="progressRail">
          {chapters.map((chapter, index) => (
            <span className={index <= activeIndex ? 'on' : ''} key={chapter.key}>
              {chapter.label}
            </span>
          ))}
        </div>
      </section>

      <div className="scrollSpace">
        {chapters.map((chapter) => (
          <section className="chapter" key={chapter.key} />
        ))}
      </div>

      <section className="marketBand">
        <div>
          <p className="overline dark">Diagnostico comercial</p>
          <h2>La propuesta no empieza con una web. Empieza con mercado.</h2>
        </div>
        <div className="marketGrid">
          <article>
            <span>01</span>
            <h3>Destino con historia</h3>
            <p>Paraiso colonial construido en 1888, ubicado a una hora de Medellin: suficiente narrativa para vender experiencia, no solo hospedaje.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Cuatro frentes de ingreso</h3>
            <p>Hotel, restaurante, cafe/bar y eventos necesitan caminos separados de conversion, pero una misma operacion central.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Instagram ya prueba el deseo</h3>
            <p>La marca tiene fotografia, comunidad y aspiracion. La web debe capturar esa atencion y convertirla en reservas medibles.</p>
          </article>
        </div>
      </section>

      <section className="systemBand">
        <div className="systemIntro">
          <p className="overline">La capa invisible</p>
          <h2>Lo hermoso atrae. Lo conectado vende y sostiene.</h2>
          <p>
            Solvers conecta la fachada visual con la operacion real: cada mensaje, reserva, evento, pago y tarea entra a un sistema pensado para La Amalia.
          </p>
        </div>
        <div className="opsGrid">
          {ops.map(([title, text], index) => (
            <article key={title} style={{ '--delay': index }}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="closing">
        <div className="closingImage">
          <img src="/assets/la-amalia-rooms-weddings.jpg" alt="" />
        </div>
        <div className="closingCopy">
          <p className="overline">Entrega propuesta</p>
          <h2>Una primera impresion que se siente hecha para ellos.</h2>
          <p>
            Esta demo presenta a La Amalia como destino premium y a Solvers como el equipo capaz de construir la experiencia, la conversion y el sistema interno.
          </p>
          <a href="https://wa.me/573216424600" target="_blank" rel="noreferrer">Conversar con Solvers</a>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
