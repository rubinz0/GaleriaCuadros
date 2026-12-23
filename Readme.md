Js y data en caso de tener información de los cuadros:
id: 1,
    titulo: "Atardecer en el Mar",
    tecnica: "Óleo sobre lienzo",
    anio: 2024,
    medidas: "80x60 cm",
    imagen: "img/prueba1.webp",
    descripcion: "Una exploración de tonos cálidos y luz natural."


    <article class="tarjeta">
        <div class="tarjeta-imagen">
          <img src="${cuadro.imagen}" alt="${cuadro.titulo}" loading="lazy">
        </div>
        <div class="tarjeta-info">
          <h2>${cuadro.titulo}</h2>
          <p class="meta">${cuadro.tecnica} | ${cuadro.anio}</p>
          <p class="medidas">${cuadro.medidas}</p>
          <p class="descripcion">${cuadro.descripcion}</p>
        </div>
      </article>


  para filtrar cuadros premiados

  // Importamos LA MISMA lista que usamos en la galería principal
import { misCuadros } from './data.js';

// 1. Filtramos SOLO los que tienen el atributo "premiado"
const obrasPremiadas = misCuadros.filter(cuadro => cuadro.premiado);

// 2. Filtramos SOLO los que tienen el atributo "imagenDetalle" (Assemblage)
const obrasExperimentales = misCuadros.filter(cuadro => cuadro.imagenDetalle);

// Y a partir de aquí, el código que ya teníamos para dibujarlos funciona igual:
const premiosContenedor = document.getElementById('premios-contenedor');
obrasPremiadas.forEach(obra => {
  premiosContenedor.innerHTML += `
    <article class="obra-hero">
      <img src="${obra.imagen}" class="img-clickeable">
      <div class="obra-hero-info">
        <div class="premio-insignia">🏆 ${obra.premiado}</div>
        <h3>${obra.titulo}</h3>
      </div>
    </article>
  `;
});



COPIA:
/* Reseteo básico */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Helvetica Neue', Arial, sans-serif;
  background-color: #f4f4f4;
  color: #333;
  padding: 20px;
}

/* Estilos del encabezado */
.header {
  text-align: center;
  padding: 40px 20px;
  margin-bottom: 20px;
}

.header h1 {
  font-size: 2.8rem;
  margin-bottom: 10px;
  color: #111;
}

.header p {
  font-size: 1.2rem;
  color: #666;
}

.contador-cuadros {
  max-width: 1200px;
  margin: -15px auto 25px auto;
  padding: 0 20px;
  text-align: center;
  font-size: 0.9rem;
  color: #888;
  letter-spacing: 0.5px;
}

/* Sistema de Grid para la galería */
.galeria-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;
}

.nav-principal {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-bottom: 20px;
}

.nav-principal a {
  text-decoration: none;
  color: #888;
  font-size: 1.1rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding-bottom: 5px;
  border-bottom: 2px solid transparent;
  transition: all 0.3s ease;
}

.nav-principal a:hover,
.nav-principal a.activo {
  color: #111;
  border-bottom: 2px solid #111;
}


/* Estilos de la tarjeta */
.tarjeta {
  background-color: #fff;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.tarjeta:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 25px rgba(0,0,0,0.15);
}

/* Contenedor de la imagen */
.tarjeta-imagen {
  width: 100%;
  aspect-ratio: 4/3; 
  overflow: hidden;
  background-color: #eaeaea; /* Color de fondo mientras carga la imagen */
}

.tarjeta-imagen img {
  width: 100%;
  height: 100%;
  object-fit: cover; /* Recorta la imagen sin deformarla para llenar el espacio */
  display: block;
  transition: transform 0.5s ease;
}

.tarjeta:hover .tarjeta-imagen img {
  transform: scale(1.08); 
}

/* Información del cuadro */
.tarjeta-info {
  padding: 20px;
}

.tarjeta-info h2 {
  font-size: 1.3rem;
  margin-bottom: 8px;
  color: #222;
}

.tarjeta-info .meta {
  font-size: 0.85rem;
  font-weight: bold;
  color: #888;
  text-transform: uppercase;
  margin-bottom: 4px;
}

.tarjeta-info .medidas {
  font-size: 0.85rem;
  color: #aaa;
  margin-bottom: 12px;
}

.tarjeta-info .descripcion {
  font-size: 0.95rem;
  line-height: 1.5;
  color: #555;
}


.tarjeta-imagen {
  cursor: pointer; /* Cambia la flecha por la manito */
}

/* Modal*/
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.92); 
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease;
}

.modal.activo {
  opacity: 1;
  visibility: visible;
}

.modal img {
  max-width: 95vw; 
  max-height: 92vh; 
  object-fit: contain; 
  box-shadow: 0 10px 30px rgba(0,0,0,0.8);
  border-radius: 4px;
}

.boton-cerrar {
  position: absolute;
  top: 30px;
  right: 40px;
  width: 50px;
  height: 50px;
  background-color: rgba(255, 255, 255, 0.2); 
  color: white;
  border: none;
  border-radius: 50%; 
  font-size: 32px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: background-color 0.3s;
  z-index: 1001; 
}

.boton-cerrar:hover {
  background-color: rgba(255, 255, 255, 0.5);
}


/* Filtros */
.filtros-contenedor {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  justify-content: center;
  max-width: 1200px;
  margin: 0 auto 40px auto;
  padding: 0 20px;
}

.filtros-contenedor input,
.filtros-contenedor select {
  padding: 14px 18px;
  border: 1px solid #e2e2e2;
  border-radius: 8px;
  font-size: 0.95rem;
  color: #333;
  background-color: #fff;
  outline: none;
  font-family: inherit;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
  transition: all 0.3s ease;
}

.filtros-contenedor input {
  flex-grow: 1; 
  max-width: 400px;
}

.filtros-contenedor select {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  cursor: pointer;
  padding-right: 45px; 
  
  background-image: url("/img/flecha.svg");
  background-repeat: no-repeat;
  background-position: right 18px top 50%;
  background-size: 10px auto;
}

/* Efecto al pasar el ratón */
.filtros-contenedor input:hover,
.filtros-contenedor select:hover {
  border-color: #c4c4c4;
}

/* Efecto elegante al hacer clic (Anillo de enfoque) */
.filtros-contenedor input:focus,
.filtros-contenedor select:focus {
  border-color: #222;
  box-shadow: 0 0 0 3px rgba(34, 34, 34, 0.1);
}

/* =========================================
   ESTADO VACÍO (CUANDO NO HAY RESULTADOS)
   ========================================= */
.sin-resultados {
  /* Esto hace que el mensaje ocupe todas las columnas disponibles del grid */
  grid-column: 1 / -1; 
  
  text-align: center;
  padding: 60px 20px;
  margin-top: 20px;
  background-color: transparent;
  
  /* Borde punteado que da un aspecto de "espacio vacío" muy de diseño */
  border: 2px dashed #dcdcdc; 
  border-radius: 12px;
  
  color: #888;
  font-size: 1.1rem;
  font-weight: 300;
  
  /* Usamos flexbox para alinear el texto y el pseudo-icono */
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

/* Añadimos un pequeño icono antes del texto usando solo CSS */
.sin-resultados::before {
  content: '🖼️'; /* Icono de un cuadro */
  font-size: 2.5rem;
  filter: grayscale(100%); /* Lo ponemos en blanco y negro para mantener el estilo minimalista */
  opacity: 0.4;
}


/* =========================================
   PÁGINA DE ARCHIVO, EXPOSICIONES Y PRENSA
   ========================================= */
.contenedor-archivo {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 20px 80px 20px;
}

.bloque-archivo {
  margin-bottom: 80px;
}

.titulo-archivo {
  font-size: 1.9rem;
  color: #111;
  margin-bottom: 30px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e0e0e0;
}

/* Dossier de cada Exposición */
.dossier-expo {
  background: #ffffff;
  border-radius: 12px;
  padding: 35px;
  margin-bottom: 40px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
  border: 1px solid #efefef;
}

.dossier-fecha {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #888;
  margin-bottom: 6px;
}

.dossier-cabecera h3 {
  font-size: 1.6rem;
  color: #111;
  margin-bottom: 15px;
}

.dossier-descripcion {
  color: #444;
  line-height: 1.7;
  margin-bottom: 20px;
  max-width: 800px;
}

/* Etiquetas de artistas que expusieron juntos */
.expositores-lista {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 25px;
  font-size: 0.9rem;
  color: #666;
}

.tag-artista {
  background-color: #f4f4f4;
  color: #333;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  border: 1px solid #e5e5e5;
}

/* Tira de fotos dentro de cada exposición */
.dossier-galeria {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
}

.foto-expo-item {
  margin: 0;
  background: #fafafa;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #eee;
}

.foto-expo-item img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
  cursor: zoom-in;
  transition: transform 0.3s ease;
}

.foto-expo-item img:hover {
  transform: scale(1.03);
}

.foto-expo-item figcaption {
  padding: 10px 14px;
  font-size: 0.85rem;
  color: #666;
  text-align: center;
}

/* Hemeroteca y Recortes de Prensa */
.grid-hemeroteca {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 30px;
}

.ficha-prensa {
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  border: 1px solid #eaeaea;
  display: flex;
  flex-direction: column;
}

.ficha-prensa-img {
  position: relative;
  height: 260px;
  background-color: #f0efeb;
  overflow: hidden;
}

.ficha-prensa-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  cursor: zoom-in;
  transition: transform 0.4s ease;
}

.ficha-prensa:hover .ficha-prensa-img img {
  transform: scale(1.04);
}

.badge-zoom {
  position: absolute;
  bottom: 12px;
  right: 12px;
  background: rgba(17, 17, 17, 0.75);
  color: #fff;
  padding: 5px 10px;
  border-radius: 6px;
  font-size: 0.8rem;
  pointer-events: none;
}

.ficha-prensa-info {
  padding: 24px;
  flex-grow: 1;
}

.prensa-medio {
  display: block;
  font-size: 0.8rem;
  font-weight: bold;
  text-transform: uppercase;
  color: #888;
  margin-bottom: 8px;
}

.ficha-prensa-info h3 {
  font-size: 1.2rem;
  color: #111;
  margin-bottom: 14px;
  line-height: 1.4;
}

.ficha-prensa-info blockquote {
  font-family: Georgia, 'Times New Roman', serif;
  font-style: italic;
  color: #555;
  border-left: 3px solid #ccc;
  padding-left: 14px;
  font-size: 0.95rem;
  line-height: 1.6;
}


INFO

/* Reseteo básico */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Helvetica Neue', Arial, sans-serif;
  background-color: #f4f4f4;
  color: #333;
  padding: 20px;
}

/* Estilos del encabezado */
.header {
  text-align: center;
  padding: 40px 20px;
  margin-bottom: 20px;
}

.header h1 {
  font-size: 2.8rem;
  margin-bottom: 10px;
  color: #111;
}

.header p {
  font-size: 1.2rem;
  color: #666;
}

/* =========================================
   NAVEGACIÓN PRINCIPAL
   ========================================= */
.nav-principal {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-bottom: 20px;
}

.nav-principal a {
  text-decoration: none;
  color: #888;
  font-size: 1.1rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding-bottom: 5px;
  border-bottom: 2px solid transparent;
  transition: all 0.3s ease;
}

.nav-principal a:hover,
.nav-principal a.activo {
  color: #111;
  border-bottom: 2px solid #111;
}

/* Estilos del encabezado */
.header {
  text-align: center;
  padding: 40px 20px;
  margin-bottom: 20px;
}

.header h1 {
  font-size: 2.8rem;
  margin-bottom: 10px;
  color: #111;
}

.header p {
  font-size: 1.2rem;
  color: #666;
}


/* =========================================
   ESTILOS DE LA PÁGINA "EL AUTOR"
   ========================================= */
.contenedor-autor {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 20px 80px 20px;
}

.subtitulo-seccion {
  color: #666;
  font-size: 1.1rem;
  margin-bottom: 40px;
  margin-top: -10px;
}

/* 1. Biografía (Split Screen) */
.bio-seccion {
  display: flex;
  align-items: center;
  gap: 50px;
  margin-bottom: 80px;
}

.bio-imagen {
  flex: 1;
}

.bio-imagen img {
  width: 100%;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  /* Filtro opcional para dar un tono más serio a la foto del autor */
  filter: sepia(20%) grayscale(50%); 
}

.bio-texto {
  flex: 1;
}

.bio-texto h1 {
  font-size: 2.5rem;
  margin-bottom: 20px;
  color: #111;
}

.bio-texto p {
  font-size: 1.1rem;
  color: #444;
  line-height: 1.8;
  margin-bottom: 20px;
}

/* 2. Trayectoria (Línea de Tiempo) */
.trayectoria-seccion {
  margin-bottom: 80px;
  background-color: #fff;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 5px 20px rgba(0,0,0,0.03);
}

.trayectoria-seccion h2 {
  font-size: 2rem;
  margin-bottom: 40px;
}

.timeline {
  border-left: 2px solid #e2e2e2;
  padding-left: 30px;
}

.timeline-item {
  position: relative;
  margin-bottom: 30px;
}

.timeline-item:last-child {
  margin-bottom: 0;
}

/* El punto de la línea de tiempo */
.timeline-item::before {
  content: '';
  position: absolute;
  left: -37px;
  top: 5px;
  width: 12px;
  height: 12px;
  background-color: #111;
  border-radius: 50%;
  border: 4px solid #fff; /* Crea un anillo blanco alrededor del punto */
}

.timeline-anio {
  font-weight: bold;
  font-size: 1.2rem;
  color: #111;
  margin-bottom: 5px;
}

.timeline-info h3 {
  font-size: 1.1rem;
  color: #444;
  font-weight: 500;
  margin-bottom: 5px;
}

.timeline-premio {
  display: inline-block;
  background-color: #f1f1f1;
  color: #555;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 0.85rem;
  font-weight: bold;
  text-transform: uppercase;
}

/* 3. Cuadros Premiados (Gran Formato) */
.premios-seccion {
  margin-bottom: 100px;
}

.premios-seccion h2 {
  font-size: 2rem;
  margin-bottom: 10px;
}

.obra-hero {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.08);
  margin-bottom: 50px;
}

.obra-hero img {
  width: 100%;
  max-height: 60vh;
  object-fit: cover;
  cursor: pointer;
}

.obra-hero-info {
  padding: 30px;
}

.premio-insignia {
  color: #b8860b; /* Tono dorado elegante */
  font-weight: bold;
  font-size: 0.9rem;
  text-transform: uppercase;
  margin-bottom: 10px;
  letter-spacing: 1px;
}

/* 4. Arte Experimental (Assemblage / Texturas) */
.experimental-seccion {
  background-color: #e9e8e4; /* Fondo distinto, tono papel/tiza */
  margin: 0 -20px -80px -20px; /* Expande la sección al borde de la pantalla */
  padding: 60px 40px 100px 40px;
}

.experimental-seccion h2 {
  font-size: 2rem;
  margin-bottom: 10px;
}

/* Grid tipo Pinterest (Masonry puro en CSS) */
.masonry-grid {
  column-count: 2;
  column-gap: 30px;
}

.tarjeta-masonry {
  break-inside: avoid; /* Evita que la tarjeta se parta a la mitad entre columnas */
  background: #fff;
  border-radius: 8px;
  margin-bottom: 30px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
}

/* 🌟 EFECTO DE TEXTURA (Hover Dual Image) */
.imagen-dual {
  position: relative;
  width: 100%;
  cursor: zoom-in;
}

.img-normal {
  width: 100%;
  display: block;
  transition: opacity 0.5s ease;
}

/* La imagen de detalle está oculta por defecto por encima de la normal */
.img-detalle {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.5s ease;
}

/* Al pasar el ratón, invertimos opacidades */
.imagen-dual:hover .img-normal { opacity: 0; }
.imagen-dual:hover .img-detalle { opacity: 1; }

/* Responsive para pantallas pequeñas */
@media (max-width: 768px) {
  .bio-seccion { flex-direction: column; }
  .masonry-grid { column-count: 1; }
  .nav-principal { gap: 15px; }
}


.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.92); /* Fondo oscuro */
  z-index: 9999; /* Asegura que esté por encima de TODO */
  
  /* Centrado usando Flexbox */
  display: flex;
  justify-content: center;
  align-items: center;
  
  /* Oculto por defecto */
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease;
}

/* Esta es la clase que el JavaScript añade para mostrarlo */
.modal.activo {
  opacity: 1;
  visibility: visible;
}

/* La imagen en grande */
.modal img {
  max-width: 95vw;
  max-height: 92vh;
  object-fit: contain; /* Evita que la foto se deforme */
  box-shadow: 0 10px 30px rgba(0,0,0,0.8);
  border-radius: 4px;
}

/* El botón de la X para cerrar */
.boton-cerrar {
  position: absolute;
  top: 30px;
  right: 40px;
  width: 50px;
  height: 50px;
  background-color: rgba(255, 255, 255, 0.15);
  color: white;
  border: none;
  border-radius: 50%;
  font-size: 32px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: background-color 0.3s;
  z-index: 10000;
}

.boton-cerrar:hover {
  background-color: rgba(255, 255, 255, 0.4);
}<>

prueba commit