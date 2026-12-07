/* The words for the project summary clips (components/ProjectReel.tsx): the
   play button's labels, and the points shown over each clip, one per shot, in
   clip order. A clip's shot count lives in its build, so a project's list must
   stay as long as its clip has shots. */
import type { ReelCopy } from './en';
const es: ReelCopy = {
  /** the play button's aria-label before and while the clip plays */
  play: 'Reproducir el clip de {title}',
  stop: 'Detener el clip de {title}',
  /** the note shown when the browser won't start videos by themselves (components/AutoplayNote.tsx) */
  autoplay: {
    ios: "La reproducción automática está bloqueada en este dispositivo. Para activarla, ve a Ajustes > Accesibilidad > Movimiento > Previsualizar vídeos automáticamente, y desactiva el Modo de bajo consumo si lo tienes activado.",
    other: 'La reproducción automática está bloqueada en este navegador, así que los vídeos muestran una imagen fija.',
    close: 'Cerrar',
  },
  points: {
    'proj-waterslop': ['Placa de cuatro capas en KiCad', 'Carcasa a presión sin tornillos', 'Lee los dígitos en el chip', 'Se configura desde una Cardputer', 'Entrenada con contadores simulados'],
    'proj-june': ['Tres móviles en directo por 5G', 'Se conduce desde mi consola web', 'Informa con GPS y sensores', 'Láser y zumbador a demanda', 'Un segundo de retraso a 8 km'],
    'proj-pip': ['Te señala cosas en pantalla', 'Crea sus propias apps', 'Un escritorio por chat', 'Juega al tres en raya contigo', 'Cada agente ayudante tiene su Pip'],
    'proj-lidar': ['Cuatro sensores barren la sala', 'El escaneo se rellena al girar', 'Gíralo en tu navegador', '68.206 puntos, en color'],
    'proj-beadreader': ['Un lector privado para amigos', 'Recuerda tu página', 'Mira quién lee en directo', 'Filtro de contenido por lector'],
    'proj-pantry': ['Escanea el código de barras', 'Elige cuándo caduca', 'Mira qué comer primero'],
    'proj-ruler': ['Rueda sobre lo que sea', 'Mide mientras rueda', 'La longitud sale en pantalla'],
    'proj-spotify': ['Gíralo para cambiar la pantalla', 'La cola al inclinarlo a la izquierda', 'Letras al compás de la canción'],
    'proj-cadmouse': ['Ratón 3D inalámbrico para Onshape', 'Lo giras y el modelo gira', 'Acércate a los detalles'],
    'proj-balancer': ['Lo sueltas y se mantiene en pie', 'La rueda frena cada vaivén', 'Se ajusta en vivo por Wi-Fi'],
    'proj-lumen': ['Habla con palabras normales', 'Whisper y DeepSeek lo interpretan', 'La habitación responde'],
    'proj-ema': ['Panel de casa inteligente en vivo', 'Luces desde el navegador', 'La habitación 3D lo sigue'],
  },
};
export default es;
