# Microcontroladores (8051)

Sitio de la asignatura. Ver `CLAUDE.md` para el estado del contenido.

## AprendeMicro

Doce clases con quince vídeos (aprox. 70 min) divididas en 231 capítulos. Puedes saltar al
ejemplo, a la práctica o al resumen. La primera clase presenta una lámpara automática, los bits, la memoria y las instrucciones.
Las animaciones 2D muestran las funciones de los componentes y el recorrido de los datos.

Sirve la raíz del repositorio con `python3 -m http.server 8000` y abre
[AprendeMicro](aprendemicro/). Se puede entrar a una clase con
`aprendemicro/#clase-4`, a su programa con `simulador.html?lab=4` o a un examen
con `aprendemicro/#examen-1`.

- **Procesador**. Ciclo de instrucción, bancos y pila, bucles y conexión del LED.
- **Periféricos**. ADC, teclado y display, motor e interrupciones.
- **Sistemas**. Temporizadores, transmisión UART, control por puerto serie y C con SDCC.

Los números de clase del 1 al 12 relacionan `js/labs.js`, `aprendemicro/clases.js`,
`aprendemicro/retos.js` y los archivos de `aprendemicro/media/`. Mantén ese orden
para conservar enlaces y notas. La pista de subtítulos se comparte entre todas
las calidades de cada clase. El reproductor descarga solo el MP4 elegido y lo
reproduce desde memoria para admitir saltos en servidores sin soporte de rangos.
La selección de calidad, los subtítulos, la posición por clase y las notas se guardan en el navegador.
No hay cuentas ni envío de calificaciones.

### Proyecto de cierre

Abre el [voltímetro serie](simulador.html?lab=proyecto) con un ciclo de 1 µs.
Pon `80` en la entrada externa de P0, sal del campo y pulsa Ejecutar. El terminal
debe mostrar `2,5`. La entrada representa el byte **ya convertido** por el ADC.
En `aprendemicro/` puedes compilar la versión C con `sdcc -mmcs51 voltimetro.c`.

El campo de cada capítulo en `clases.js` sigue el orden de inicio en segundos,
título, clave visual, lectura, sección y desarrollo opcional. Al editar los vídeos
actualiza también las duraciones y los tiempos del archivo VTT correspondiente.
