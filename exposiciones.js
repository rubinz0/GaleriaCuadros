// Asegúrate de que el nombre del archivo coincida exactamente con el tuyo (mayúsculas/minúsculas)
import { exposiciones, recortesPrensa } from './data/dataExposiciones.js';

document.addEventListener('DOMContentLoaded', () => {
  
  // =========================================
  // 1. RENDERIZAR EXPOSICIONES DETALLADAS
  // =========================================
  const exposicionesContenedor = document.getElementById('exposiciones-contenedor');

  if (exposicionesContenedor && exposiciones) {
    exposiciones.forEach(exp => {
      // Si hay artistas participantes, creamos sus etiquetas; si no, lo dejamos vacío
      const artistasHTML = exp.artistas && exp.artistas.length > 0
        ? `<div class="expositores-lista">
             <span>Artistas participantes:</span>
             ${exp.artistas.map(artista => `<span class="tag-artista">${artista}</span>`).join('')}
           </div>`
        : '';

      // Generamos la galería de fotos de esa exposición (sala, revistas, catálogo)
      const fotosHTML = exp.fotos && exp.fotos.length > 0
        ? exp.fotos.map(foto => `
            <figure class="foto-expo-item">
              <img src="${foto.url}" alt="${foto.pie || exp.titulo}" class="img-clickeable" loading="lazy">
              ${foto.pie ? `<figcaption>${foto.pie}</figcaption>` : ''}
            </figure>
          `).join('')
        : '';

      exposicionesContenedor.innerHTML += `
        <article class="dossier-expo">
          <div class="dossier-cabecera">
            <div>
              <span class="dossier-fecha">${exp.fecha} · ${exp.lugar}</span>
              <h3>${exp.titulo}</h3>
            </div>
          </div>
          <p class="dossier-descripcion">${exp.descripcion}</p>
          ${artistasHTML}
          <div class="dossier-galeria">
            ${fotosHTML}
          </div>
        </article>
      `;
    });
  }

  // =========================================
  // 2. RENDERIZAR RECORTES DE PRENSA Y REVISTAS
  // =========================================
  const prensaContenedor = document.getElementById('prensa-contenedor');

  if (prensaContenedor && recortesPrensa) {
    recortesPrensa.forEach(recorte => {
      prensaContenedor.innerHTML += `
        <article class="ficha-prensa">
          <div class="ficha-prensa-img">
            <img src="${recorte.imagen}" alt="${recorte.titular}" class="img-clickeable" loading="lazy">
            <span class="badge-zoom">🔍 Ampliar lectura</span>
          </div>
          <div class="ficha-prensa-info">
            <span class="prensa-medio">${recorte.medio} · ${recorte.fecha}</span>
            <h3>${recorte.titular}</h3>
            ${recorte.cita ? `<blockquote>${recorte.cita}</blockquote>` : ''}
          </div>
        </article>
      `;
    });
  }

  // =========================================
  // 3. LÓGICA DEL MODAL EN PANTALLA COMPLETA
  // =========================================
  const modal = document.getElementById('modal');
  const imagenModal = document.getElementById('imagen-modal');
  const btnCerrar = document.getElementById('btn-cerrar');

  document.body.addEventListener('click', (evento) => {
    if (evento.target.classList.contains('img-clickeable')) {
      imagenModal.src = evento.target.src;
      modal.classList.add('activo');
      document.body.style.overflow = 'hidden';
    }
  });

  if (btnCerrar) {
    btnCerrar.addEventListener('click', () => {
      modal.classList.remove('activo');
      document.body.style.overflow = 'auto';
    });
  }
});