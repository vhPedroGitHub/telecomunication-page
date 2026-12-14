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
const reloj = t => Math.floor(t/60) + ":" + numero(Math.floor(t%60));
const bit = '<img src="bit.svg" alt="Bit">';
const guia = texto => '<div class="guia">' + bit + '<div>' + texto + '</div></div>';
const enlace = id => id === "clase-1" ? "Del procesador al primer programa · 4 vídeos" : id.startsWith("clase") ? microLabs[Number(id.split("-")[1]) - 1][0] : "Autoevaluación";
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
      <div class="eyebrow">Taller de 8051 · 12 clases · 15 vídeos · ${Math.round(duraciones.reduce((a,b)=>a+b,0)/60)} min</div>
      <h1>Aprende<span>Micro</span></h1>
      <p>Soy Bit. Empezaremos con una lámpara que se enciende al anochecer. Después aprenderás a escribir y probar tu primer programa en el 8051. Al final podrás enviar una orden por el puerto serie y controlar un indicador.</p>
      <div class="actions"><a class="action" href="#${actual==="clase-1" && estado.intro ? "clase-1/" + estado.intro : actual || "clase-1"}">${!actual ? 'Repasar' : estado.actual ? 'Continuar' : 'Empezar'} →</a>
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
        <span>${enlace(id)}${j<4 ? `<small class="tiempo">${reloj(duraciones[4*i+j])} min</small>` : ""}</span><small>${id in estado ? estado[id]+' %' : id===actual?'Aquí vas':''}</small><span>→</span>
      </a>`).join('')}</div></article>`).join('')}
  </section>`;
}

const inicio = ["El procesador", "Datos y memoria", "El 8051 por dentro", "Las primeras instrucciones"];
const destino = i => i ? "#clase-1/" + (i+1) : "#clase-1";
function leccion(n, parte, archivo) {
  const [titulo, tema, asm] = microLabs[n-1];
  const escenas = n === 1 ? videosInicio[parte] : clases[n-1];
  const atajos = ["Ejemplo", "Práctica", "Resumen"].map(tipo =>
    [tipo, escenas.findIndex(s => s[4] === tipo)]).filter(([,i]) => i >= 0);
  return `<div class="eyebrow">Clase ${numero(n)} / 12 · Tema ${tema} · ${reloj(n===1 ? tiemposInicio[parte] : duraciones[n-1])} min</div>
    <h1>${n===1 ? inicio[parte] : titulo}</h1>
    ${n===1 ? `<nav class="actions" aria-label="Vídeos de introducción">${inicio.map((nombre,i)=>`<a class="action ${i===parte?'':'alt'}" href="${destino(i)}">${i+1}. ${nombre}</a>`).join('')}</nav>` : ''}
    <div class="estudio"><div>
      <video controls playsinline preload="metadata" aria-label="${titulo}">
        <track kind="subtitles" src="media/${archivo}.vtt" srclang="es" label="Español">
      </video>
      <div class="ajustes"><label>Calidad <select id="calidad">${[720,480,360,240,144].map(h => `<option value="${h}">${h}p</option>`).join('')}</select></label>
      <button id="cc" aria-pressed="false">CC · Español</button><a id="descarga" download>Descargar vídeo</a><a href="media/${archivo}.vtt" download>Subtítulos .vtt</a></div>
      <p role="status" id="error"></p>
      <nav class="atajos" aria-label="Saltar a una sección">
        ${atajos.map(([tipo,i]) => `<button data-ir="${i}">${tipo} · ${reloj(escenas[i][0])}</button>`).join("")}
      </nav>
    </div><aside>
      ${guia('Elige un capítulo o sigue el vídeo. Guardaré tu posición en este navegador.')}
      <div class="capitulos" aria-label="Capítulos" role="group">${escenas.map(([t,nombre],i)=>`<button data-parte="${i}"><small>${reloj(t)}</small>${nombre}</button>`).join('')}</div>
    </aside></div>
    <section class="lectura">
      <div class="eyebrow" id="fase"></div><h2 id="titulo"></h2><code id="dato"></code>
      <p id="texto"></p>
      <pre id="desarrollo" hidden></pre>
      <div class="acciones-lectura"><button id="anterior">← Anterior</button><button id="avanzar"></button></div>
    </section>
    ${n===1 && parte<3 ? `<a class="action" href="${destino(parte+1)}">Siguiente vídeo · ${inicio[parte+1]} →</a>` : `<section class="banco">
      <h2>Tu turno en el simulador</h2>
      <p>Abre el programa ya cargado. Sigue estos pasos y compara tus resultados con la clase.</p>
      <ol>${instruccionesLab[n-1].map(s=>`<li>${s}</li>`).join('')}</ol>
      <details><summary>Consultar ensamblador</summary><pre>${asm}</pre></details>
      <div class="actions"><a class="action" href="../simulador.html?lab=${n}" target="_blank" rel="noopener">Abrir práctica ↗</a>
      <a href="../temas/t${tema}-${temas[tema-1]}.html">Tema completo →</a>
      ${n===12?'<a href="led.c" download>Descargar led.c</a>':''}</div>
    </section>`}
    ${n===12 ? `<section class="banco">
      <h2>Proyecto final · Voltímetro serie</h2>
      <p>Usa Timer 0 para pedir una muestra cada 100 ms y Timer 1 para generar los baudios. El byte externo en P0 representa el dato ya convertido por el ADC. El programa envía la medida por UART.</p>
      <ol>${proyectoFinal.pasos.map(paso=>`<li>${paso}</li>`).join("")}</ol>
      <details><summary>¿Qué debería mostrar el terminal?</summary>
      <p>00h produce 0,0. Con 80h obtienes 2,5 y con FFh, 4,9. El escalado trunca las décimas. La marca de tiempo se activa cada 250 µs × 100 × 4. Enviar cuatro caracteres a unos 1200 bit/s consume unos 33 ms y deja margen para la siguiente medida.</p></details>
      <div class="actions"><a class="action" href="../simulador.html?lab=proyecto" target="_blank" rel="noopener">Ejecutar proyecto ↗</a><a download href="voltimetro.c">Descargar versión C</a></div>
      <p>Para compilarla con SDCC, ejecuta <code>sdcc -mmcs51 voltimetro.c</code>. El IDE web ejecuta la versión en ensamblador.</p>
    </section>` : ""}`;
}

let liberarVideo;

function reproductor(n, indice, archivo) {
  const video = app.querySelector("video");
  const calidad = app.querySelector("#calidad");
  const cc = app.querySelector("#cc");
  const escenas = n===1 ? videosInicio[indice] : clases[n-1];
  const siguienteVideo = n===1 && indice<3;
  const botones = [...app.querySelectorAll("[data-parte]")];
  const avanzar = app.querySelector("#avanzar");
  const anterior = app.querySelector("#anterior");
  const lista = app.querySelector(".capitulos");
  const marca = n === 1 ? "intro-" + indice : "posicion-" + n;
  let parte = -1;
  const ultima = escenas.length - 1;
  function mostrar(i) {
    if (parte === i) return;
    parte = i;
    botones.forEach((btn,k)=>btn.setAttribute("aria-pressed", String(i===k)));
    const boton = botones[i];
    if (boton.offsetTop < lista.scrollTop ||
        boton.offsetTop + boton.offsetHeight > lista.scrollTop + lista.clientHeight) {
      lista.scrollTop = boton.offsetTop - lista.clientHeight / 3;
    }
    const [,titulo,dato,texto,tipo,desarrollo] = escenas[i];
    app.querySelector("#fase").textContent = tipo + " · " + (i+1) + " de " + escenas.length;
    app.querySelector("#titulo").textContent = titulo;
    app.querySelector("#dato").textContent = dato;
    app.querySelector("#texto").textContent = texto;
    app.querySelector("#desarrollo").hidden = !desarrollo;
    app.querySelector("#desarrollo").textContent = desarrollo || "";
    anterior.disabled = i===0;
    avanzar.textContent = i===ultima ? (siguienteVideo ? "Siguiente vídeo →" : "Ir a los ejercicios ↓") : "Siguiente parte →";
  }
  function saltar(i) {
    mostrar(i);
    video.currentTime = escenas[i][0] + 0.08;
  }
  botones.forEach((btn,i)=>btn.onclick=()=>saltar(i));
  app.querySelectorAll("[data-ir]").forEach(btn=>btn.onclick=()=>saltar(Number(btn.dataset.ir)));
  anterior.onclick = () => saltar(parte-1);
  avanzar.onclick = () => {
    if (parte<ultima) saltar(parte+1);
    else if (siguienteVideo) location.hash = destino(indice+1);
    else app.querySelector("form").scrollIntoView();
  };
  function recordar() {
    if (video.readyState===0 || video.seeking) return;
    estado[marca] = video.ended ? 0 : Math.floor(video.currentTime);
    guardar();
  }
  video.ontimeupdate = () => {
    if (video.readyState===0 || video.seeking) return;
    mostrar(escenas.findLastIndex(s=>s[0]<=video.currentTime));
    if (Math.abs(video.currentTime-(estado[marca]||0))>=5) recordar();
  };
  video.onpause = video.onended = recordar;
  window.addEventListener("pagehide", recordar);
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
  // El blob permite navegar por capítulos incluso
  // cuando el servidor estático local no admite peticiones HTTP por rangos.
  let solicitud, url;
  liberarVideo = () => {
    window.removeEventListener("pagehide", recordar);
    recordar();
    solicitud?.abort();
    video.pause();
    if (url) URL.revokeObjectURL(url);
  };
  async function cargar() {
    solicitud?.abort();
    solicitud = new AbortController();
    const {signal} = solicitud;
    const src = "media/" + archivo + "-" + calidad.value + ".mp4";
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
    const tiempo = video.src || video.currentTime ? video.currentTime : (estado[marca] || 0);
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
  mostrar(Math.max(0, escenas.findLastIndex(s=>s[0]<=(estado[marca] || 0))));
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
  const [id, video] = location.hash.slice(1).split("/");
  const parte = id==="clase-1" && /^[1-4]$/.test(video) ? Number(video)-1 : 0;
  if (!pasos.includes(id)) {
    document.title = "AprendeMicro · Taller de 8051";
    app.innerHTML = ruta();
  } else {
    const n = Number(id.split("-")[1]);
    const archivo = parte ? `1${parte}-part` : n;
    const examen = id.startsWith("examen");
    estado.actual = id;
    if (id==="clase-1") estado.intro = parte+1;
    guardar();
    document.title = enlace(id) + " · AprendeMicro";
    app.innerHTML = `<div class="aula"><a class="volver" href="#ruta">← Mi recorrido</a>
      ${examen ? `<div class="eyebrow">Autoevaluación · Bloque 0${n}</div><h1>${bloques[n-1]}</h1><p>Resuelve al menos tres de los cuatro problemas para aprobar.</p>` : leccion(n, parte, archivo)}
      <form></form></div>`;
    if (!examen) reproductor(n, parte, archivo);
    if (n===1 && !examen && parte<3) { app.querySelector("form").remove(); app.focus({preventScroll:true}); window.scrollTo(0,0); return; }
    evaluar(id, examen ? retos.slice(4*n-4,4*n).map(r=>r[2]) : retos[n-1].slice(0,2));
  }
  app.focus({preventScroll:true});
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",abrir);
abrir();
