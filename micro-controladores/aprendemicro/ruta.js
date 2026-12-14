"use strict";

const app = document.querySelector("#taller");
const bloques = ["El procesador y sus instrucciones", "Del sensor al movimiento", "Tiempo, comunicación y C"];
const temas = ["microprocesador", "familia-8051", "instrucciones", "puertos-y-aplicaciones",
  "interrupciones", "temporizadores", "puerto-serie", "programacion-c"];
const pasos = bloques.flatMap((_, i) => [
  ...[1, 2, 3, 4].map(n => "clase-" + (4 * i + n)), "examen-" + (i + 1)
]);
const clave = "aprendemicro.8051.v1";
let estado = {};
let local = true;
try {
  estado = JSON.parse(localStorage.getItem(clave)) || {};
  localStorage.setItem(clave, JSON.stringify(estado));
} catch { local = false; }

function guardar() {
  try { localStorage.setItem(clave, JSON.stringify(estado)); }
  catch { local = false; }
}
const aprobado = id => estado[id] >= 75;
const numero = n => String(n).padStart(2, "0");
const bit = '<img src="bit.svg" alt="Bit">';
const guia = texto => '<div class="guia">' + bit + '<div>' + texto + '</div></div>';
const enlace = id => id.startsWith("clase") ? microLabs[Number(id.split("-")[1]) - 1][0] : "Autoevaluación";
const barajar = lista => {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
};

function ruta() {
  const hechos = pasos.filter(aprobado).length;
  const siguiente = pasos.find(id => !aprobado(id));
  const actual = pasos.includes(estado.actual) && !aprobado(estado.actual) ? estado.actual : siguiente;
  return `<section class="board cover">
    <div class="intro">
      <div class="eyebrow">Taller de 8051 · 12 videoclases</div>
      <h1>Aprende<span>Micro</span></h1>
      <p>Soy Bit. Vamos a programar un chip juntos. Primero seguiremos una suma. Al final podrás enviar una orden por el puerto serie y ver cómo cambia un pin.</p>
      <div class="actions"><a class="action" href="#${actual || 'clase-1'}">${!actual ? 'Repasar' : estado.actual ? 'Continuar' : 'Empezar'} →</a>
      <a class="alt action" href="../simulador.html">Abrir el IDE</a></div>
    </div>${bit}
  </section>
  <section class="mapa">
    <div class="avance"><h2>Tu recorrido</h2><strong>${hechos} de 15</strong></div>
    <progress aria-label="Clases y exámenes aprobados" value="${hechos}" max="15"></progress>
    <p class="nota">${local ? 'Tu mejor nota queda en este navegador.' : 'El navegador bloquea el guardado. Tu progreso durará hasta recargar.'} Apruebas con un 75 %. Puedes repetir cada actividad.</p>
    ${bloques.map((nombre, i) => `<article class="grupo">
      <div class="etiqueta"><span class="eyebrow">Bloque 0${i+1}</span><h3>${nombre}</h3></div>
      <div class="lista">${pasos.slice(5*i,5*i+5).map((id, j) => `<a class="fila ${j===4?'examen':''}" href="#${id}">
        <span class="numero ${aprobado(id)?'listo':''}">${aprobado(id) ? '✓' : j===4?'✎':numero(i*4+j+1)}</span>
        <span>${enlace(id)}</span><small>${id in estado ? estado[id]+' %' : id===actual?'Aquí vas':''}</small><span>→</span>
      </a>`).join('')}</div></article>`).join('')}
  </section>`;
}

function leccion(n) {
  const [titulo, tema, asm] = microLabs[n-1];
  const escenas = clases[n-1];
  return `<div class="eyebrow">Clase ${numero(n)} / 12 · Tema ${tema}</div>
    <h1>${titulo}</h1>
    <div class="estudio"><div>
      <video controls playsinline preload="metadata" aria-label="${titulo}">
        <track kind="subtitles" src="media/${n}.vtt" srclang="es" label="Español">
      </video>
      <div class="ajustes"><label>Calidad <select id="calidad">${[720,480,360,240,144].map(h => `<option value="${h}">${h}p</option>`).join('')}</select></label>
      <button id="cc" aria-pressed="false">CC · Español</button><a id="descarga" download>Descargar vídeo</a><a href="media/${n}.vtt" download>Subtítulos .vtt</a></div>
      <p role="status" id="error"></p>
    </div><aside>
      ${guia('Elige una parte para saltar al vídeo o leer la explicación.')}
      <div class="capitulos">${escenas.map(([t,nombre],i)=>`<button data-parte="${i}"><small>${Math.floor(t/60)}:${numero(Math.floor(t%60))}</small>${nombre}</button>`).join('')}</div>
    </aside></div>
    <section class="lectura">
      <div class="eyebrow" id="fase"></div><h2 id="titulo"></h2><code id="dato"></code>
      <p id="texto"></p><button id="avanzar"></button>
    </section>
    <section class="banco">
      <h2>Tu turno en el simulador</h2>
      <p>Abre el programa ya cargado. Sigue estos pasos y compara tus resultados con la clase.</p>
      <ol>${instruccionesLab[n-1].map(s=>`<li>${s}</li>`).join('')}</ol>
      <details><summary>Consultar ensamblador</summary><pre>${asm}</pre></details>
      <div class="actions"><a class="action" href="../simulador.html?lab=${n}" target="_blank" rel="noopener">Abrir práctica ↗</a>
      <a href="../temas/t${tema}-${temas[tema-1]}.html">Tema completo →</a>
      ${n===12?'<a href="led.c" download>Descargar led.c</a>':''}</div>
    </section>`;
}

let liberarVideo;

function reproductor(n) {
  const video = app.querySelector("video");
  const calidad = app.querySelector("#calidad");
  const cc = app.querySelector("#cc");
  const escenas = clases[n-1];
  const botones = [...app.querySelectorAll("[data-parte]")];
  const avanzar = app.querySelector("#avanzar");
  let parte = -1;
  function mostrar(i) {
    if (parte === i) return;
    parte = i;
    botones.forEach((btn,k)=>btn.setAttribute("aria-pressed", String(i===k)));
    const [,titulo,dato,texto] = escenas[i];
    app.querySelector("#fase").textContent = (i<3 ? "Teoría" : "Práctica") + " · " + (i%3+1) + " de 3";
    app.querySelector("#titulo").textContent = titulo;
    app.querySelector("#dato").textContent = dato;
    app.querySelector("#texto").textContent = texto;
    avanzar.textContent = i===5 ? "Ir a los ejercicios ↓" : "Siguiente parte →";
  }
  function saltar(i) {
    mostrar(i);
    video.currentTime = escenas[i][0] + 0.25;
  }
  botones.forEach((btn,i)=>btn.onclick=()=>saltar(i));
  avanzar.onclick = () => {
    if (parte<5) saltar(parte+1);
    else app.querySelector("form").scrollIntoView();
  };
  video.ontimeupdate = () => mostrar(escenas.findLastIndex(s=>s[0]<=video.currentTime));
  const pista = video.textTracks[0];
  function subtitulos(activos) {
    pista.mode = activos ? "showing" : "disabled";
    cc.setAttribute("aria-pressed", String(activos));
  }
  cc.onclick = () => subtitulos(pista.mode !== "showing");
  video.textTracks.onchange = () => {
    estado.cc = pista.mode==="showing";
    cc.setAttribute("aria-pressed",String(estado.cc));
    guardar();
  };
  // Cada pista ocupa cerca de 1 MB o menos. Un blob permite buscar incluso
  // cuando el servidor estático local no admite peticiones HTTP por rangos.
  let solicitud, url;
  liberarVideo = () => {
    solicitud?.abort();
    video.pause();
    if (url) URL.revokeObjectURL(url);
  };
  async function cargar() {
    solicitud?.abort();
    solicitud = new AbortController();
    const {signal} = solicitud;
    const src = "media/" + n + "-" + calidad.value + ".mp4";
    app.querySelector("#descarga").href = src;
    const mensaje = app.querySelector("#error");
    mensaje.textContent = "Cargando " + calidad.value + "p…";

    try {
      const respuesta = await fetch(src, {signal});
      if (!respuesta.ok) throw new Error();
      const datos = await respuesta.blob();
      if (signal.aborted) return;
      if (url) URL.revokeObjectURL(url);
      url = URL.createObjectURL(datos);
    } catch {
      if (signal.aborted) return;
      url = src;
    }
    const tiempo = video.currentTime || escenas[parte][0];
    const continuar = !video.paused;
    video.onloadedmetadata = () => {
      video.currentTime = tiempo;
      subtitulos(Boolean(estado.cc));
      mensaje.textContent = "";
      if (continuar) video.play().catch(()=>{});
    };
    video.src = url;
  }
  video.onerror = () => {
    app.querySelector("#error").textContent = "No se pudo cargar el vídeo. Prueba otra calidad o lee la clase por partes.";
  };
  calidad.value = estado.calidad || (navigator.connection?.saveData ? "240" : "720");
  calidad.onchange = () => { estado.calidad=calidad.value; guardar(); cargar(); };
  mostrar(0);
  cargar();
}

function evaluar(id, preguntas) {
  const form = app.querySelector("form");
  const indice = pasos.indexOf(id);
  const proximo = pasos[indice+1];
  const programa = id.startsWith("clase") && programas[Number(id.split("-")[1])-1];
  const total = preguntas.length + (programa ? 1 : 0);
  form.innerHTML = `<h2>${id.startsWith("examen")?"Examen del bloque":"Ejercicios"}</h2>
    ${guia("Responde sin mirar el ejemplo. Te explicaré cada respuesta al corregir.")}
    ${preguntas.map(([texto, opciones],i)=>`<fieldset><legend>${i+1}. ${texto}</legend>
      ${Array.isArray(opciones) ? barajar(opciones).map(op=>`<label><input type="radio" name="p${i}" required value="${op}"> ${op}</label>`).join('') :
      `<label>Respuesta en decimal <input type="number" name="p${i}" required step="1"></label>`}
      <p class="feedback"></p></fieldset>`).join('')}
    ${programa ? `<fieldset><legend>3. ${programa[0]}</legend>
      <pre>${programa[1] || "; Estado inicial de reset"}
; Completa la siguiente instrucción</pre>
      <label class="asm">Una línea de ASM<input name="asm" maxlength="48" type="text" required pattern=".*\\S.*" autocomplete="off" spellcheck="false"></label>
      <p class="feedback"></p></fieldset>` : ''}
    <button class="action" type="submit">Corregir</button><div role="status" tabindex="-1" id="resultado"></div>`;
  form.onsubmit = ev => {
    ev.preventDefault();
    let puntos = 0;
    const datos = new FormData(form);
    preguntas.forEach(([,ops,razon],i)=>{
      const valor = datos.get("p"+i);
      const bien = Array.isArray(ops) ? valor===ops[0] : Number(valor)===ops;
      if (bien) puntos++;
      const feedback = form.querySelectorAll(".feedback")[i];
      feedback.textContent = (bien?"✓ Correcto. ":"✗ Revisa tu respuesta. ") + razon;
      feedback.classList.toggle("bien",bien);
    });
    if (programa) {
      const [bien,mensaje] = probarLinea(datos.get("asm"),programa);
      if (bien) puntos++;
      const feedback = form.querySelector(".asm + .feedback");
      feedback.textContent = (bien ? "✓ " : "✗ ") + mensaje;
      feedback.classList.toggle("bien",bien);
    }
    const nota = Math.round(100*puntos/total);
    estado[id] = Math.max(nota,estado[id]||0);
    guardar();
    form.querySelectorAll("input,button[type=submit]").forEach(el=>el.disabled=true);
    const resultado = form.querySelector("#resultado");
    resultado.innerHTML = guia(`<strong>${puntos}/${total} · ${nota} %</strong> · ${nota>=75?'¡Aprobado!':'Repasa las explicaciones y vuelve a intentarlo.'} Mejor nota: ${estado[id]} %.`) +
      `<div class="actions"><button type="button" id="repetir">Reintentar</button><a class="action" href="#${proximo||'ruta'}">${proximo?enlace(proximo):'Ver mi progreso'} →</a></div>`;
    resultado.querySelector("#repetir").onclick = () => { evaluar(id,preguntas); form.scrollIntoView(); };
    resultado.focus();
  };
}

function abrir() {
  liberarVideo?.();
  liberarVideo = null;
  const id = location.hash.slice(1);
  if (!pasos.includes(id)) {
    document.title = "AprendeMicro · Taller de 8051";
    app.innerHTML = ruta();
  } else {
    const n = Number(id.split("-")[1]);
    const examen = id.startsWith("examen");
    estado.actual = id;
    guardar();
    document.title = enlace(id) + " · AprendeMicro";
    app.innerHTML = `<div class="aula"><a class="volver" href="#ruta">← Mi recorrido</a>
      ${examen ? `<div class="eyebrow">Autoevaluación · Bloque 0${n}</div><h1>${bloques[n-1]}</h1><p>Resuelve al menos tres de los cuatro problemas para aprobar.</p>` : leccion(n)}
      <form></form></div>`;
    if (!examen) reproductor(n);
    evaluar(id, examen ? retos.slice(4*n-4,4*n).map(r=>r[2]) : retos[n-1].slice(0,2));
  }
  app.focus({preventScroll:true});
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",abrir);
abrir();
