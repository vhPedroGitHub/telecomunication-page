// Inicio en segundos, título, clave visual y narración de cada escena.
const clases = [
  [
    [
      0,
      "¿Por qué avanza de dos en dos?",
      "PC → ROM → CPU",
      "¿Por qué el contador de programa salta de cero a dos si solo ejecutamos una instrucción? Para verlo por dentro, vamos a sumar cinco y tres con el ochenta cincuenta y uno. Antes de tocar el teclado, distingue tres funciones."
    ],
    [
      13.393,
      "Una dirección y un dato",
      "Dirección · Datos · Control",
      "La dirección indica qué posición de memoria interesa. Por el bus de datos viaja su contenido. Las señales de control indican cuándo leer o escribir. La unidad de control interpreta el código de operación y organiza cada transferencia."
    ],
    [
      27.789,
      "La suma ocurre en la ALU",
      "A ← A + 3",
      "Los registros guardan valores cerca de la unidad aritmética y lógica. En nuestra suma, el acumulador aporta el primer operando y recibe el resultado. El contador de programa, en cambio, guarda la dirección del próximo byte de código."
    ],
    [
      42.036,
      "Localiza el primer byte",
      "74 05   ·   MOV A,#5",
      "Abre la práctica en el simulador web. Pulsa Ensamblar y mira el listado. En la dirección cero, el primer byte indica que vamos a cargar el acumulador con un valor inmediato. El segundo byte es el propio cinco."
    ],
    [
      54.832,
      "Ejecuta una instrucción",
      "F7   →   PC = 0002h",
      "Pulsa Paso una vez. Busca el registro A en Procesador. Ahora contiene cinco. El contador apunta a dos porque acabamos de consumir dos bytes. La longitud de la instrucción y el tiempo que tarda son dos medidas distintas."
    ],
    [
      68.417,
      "Comprueba la predicción",
      "05h + 03h = 08h",
      "Pulsa Paso otra vez. El acumulador vale ocho y el contador llega a cuatro. Con Atrás recuperas el estado anterior. Cambia el tres por un cuatro, vuelve a ensamblar y comprueba qué registro cambia y cuál sigue la misma ruta."
    ]
  ],
  [
    [
      0,
      "¿Dónde quedó el dato?",
      "Código ≠ RAM",
      "En un microcontrolador, la memoria y los periféricos comparten chip con el procesador. Pero una dirección por sí sola no basta. La posición treinta hexadecimal puede contener código en un espacio y una variable en otro. La instrucción decide cuál usar."
    ],
    [
      15.228,
      "Bancos de registros",
      "00–07h  /  08–0Fh",
      "Los primeros treinta y dos bytes de la memoria interna forman cuatro bancos de ocho registros. Dos bits de la palabra de estado seleccionan el banco activo. Cambiar de banco cambia dónde leemos el registro cero, sin copiar su contenido."
    ],
    [
      29.56,
      "El peligro de la pila",
      "SP = 07h → 08h",
      "La pila recuerda valores en orden inverso. Al reiniciar, su puntero vale siete. Antes de guardar, aumenta en uno. Así que el primer dato apilado puede pisar el comienzo del banco uno. Vamos a provocar ese fallo."
    ],
    [
      42.761,
      "Prepara una marca",
      "RAM[08h] ← 55h",
      "En el simulador, ensambla y pulsa Paso. Busca en la primera fila de la memoria interna la columna ocho. Acabamos de escribir allí un patrón de cincos hexadecimales. Observa también el puntero de pila."
    ],
    [
      55.173,
      "Detecta la colisión",
      "PUSH ACC → AAh",
      "Avanza dos pasos. Primero cargamos el acumulador. Después lo apilamos. El puntero sube a ocho y la marca se sustituye por dos aes hexadecimales. Nadie ha escrito explícitamente esa dirección en la instrucción de pila."
    ],
    [
      69.036,
      "Reserva espacio",
      "SP = 3Fh → 40h",
      "Avanza dos pasos más. Al mover antes el puntero a sesenta y tres en decimal, la siguiente escritura cae en la dirección cuarenta hexadecimal. Reserva ese espacio también para futuras llamadas e interrupciones."
    ]
  ],
  [
    [
      0,
      "Suma una tabla",
      "2 + 3 + 4 = 9",
      "Tenemos tres muestras consecutivas en memoria. Queremos sumarlas sin escribir una instrucción distinta para cada posición. Necesitamos saber dónde empieza la tabla, cuántas muestras quedan y dónde acumular el resultado."
    ],
    [
      13.905,
      "El signo importa",
      "#30h  /  30h  /  @R0",
      "Con almohadilla cargamos un literal. Sin almohadilla leemos el contenido de una dirección directa. Con arroba seguimos un puntero. Si el registro cero contiene treinta hexadecimal, la arroba permite leer la muestra que está allí."
    ],
    [
      27.747,
      "Un bucle con salida",
      "ADD → INC → DJNZ",
      "En cada vuelta sumamos una muestra, avanzamos el puntero y decrementamos el contador. La última instrucción vuelve a la etiqueta solo si el contador aún no es cero. Un contador de ocho bits que empieza en cero pasa primero a doscientos cincuenta y cinco."
    ],
    [
      42.996,
      "Carga las muestras",
      "R0 = 30h  ·  R7 = 03h",
      "En el programa de la práctica pulsa Ensamblar. Avanza seis veces con Paso. Hemos escrito dos, tres y cuatro en memoria, preparado el puntero y el contador, y limpiado el acumulador. La línea marcada es la próxima instrucción."
    ],
    [
      56.987,
      "Sigue una vuelta",
      "A = 02h  ·  R0 = 31h",
      "Avanza tres veces. La primera suma toma el dos de memoria. El puntero avanza y el contador baja a dos. El salto nos deja otra vez sobre la suma. Si el puntero no avanzara, sumaríamos tres veces la primera muestra."
    ],
    [
      70.081,
      "Depura con una pausa",
      "A = 09h  ·  R7 = 00h",
      "Haz clic en la línea del salto final en el listado para poner un punto de ruptura. Pulsa Ejecutar. Al detenerse, comprueba que el acumulador vale nueve. Prueba a sustituir el cuatro por un cinco y predice la nueva suma."
    ]
  ],
  [
    [
      0,
      "Un cero enciende el LED",
      "+5 V → R → LED → P1.0",
      "¿Cómo puede encenderse un diodo al escribir un cero? En este montaje el pin cierra el camino hacia masa. El ánodo mira hacia la alimentación a través de una resistencia. El cátodo va al bit cero del puerto uno."
    ],
    [
      12.391,
      "Limita la corriente",
      "(5 V − 2 V) / 1 kΩ ≈ 3 mA",
      "La resistencia absorbe la tensión sobrante. Con cinco voltios y una caída de dos en el diodo, un kiloohmio limita la corriente a unos tres miliamperios, suponiendo un cero ideal. Para hardware físico comprueba los límites por pin y por puerto de tu variante."
    ],
    [
      27.939,
      "Prepara Proteus 8",
      "New Project → P → 80C51",
      "En Proteus ocho, crea un proyecto con esquema, sin placa. Pulsa la tecla pe y busca un ochenta ce cincuenta y uno con modelo de simulación, una resistencia y un led. Colócalos y añade los terminales de alimentación y tierra."
    ],
    [
      41.844,
      "Prueba el nivel bajo",
      "CLR P1.0 → FEh",
      "Antes de cablear, abre el ejemplo en el simulador web. Pulsa Paso una vez. En Puertos, el bit de la derecha de la fila uno pasa a cero. El indicador muestra el nivel lógico. Nuestro diodo externo encendería precisamente ahora."
    ],
    [
      55.387,
      "Invierte la salida",
      "SETB P1.0 → FFh",
      "Pulsa Paso de nuevo. Al subir el pin, desaparece la diferencia de potencial que mantenía el diodo encendido. Pulsa Descargar punto hex para llevar el programa a Proteus. El último salto mantiene este segundo estado."
    ],
    [
      68.737,
      "Comprueba en el esquema",
      "Program File → Debug → Paso",
      "Une el circuito como indica el dibujo. Para usar memoria interna lleva el pin de acceso externo a positivo. En las propiedades del micro carga el archivo en Program File y fija doce megahercios. Depura paso a paso. A velocidad normal el destello es demasiado breve para verlo."
    ]
  ],
  [
    [
      0,
      "De un byte a voltios",
      "0…5 V → 0…255",
      "Un conversor de ocho bits entrega uno de doscientos cincuenta y seis códigos. Si el rango ideal va de cero a cinco voltios, cada escalón mide unos diecinueve milivoltios y medio. Vamos a presentar la lectura en décimas de voltio."
    ],
    [
      13.905,
      "No leas antes de tiempo",
      "/WR → /INTR → /RD",
      "Con el conversor seleccionado, un pulso de escritura inicia la conversión. Espera a que la señal de fin baje y habilita la lectura. Conecta las ocho salidas al puerto cero y libera sus líneas escribiendo unos antes de leer. Comparte la masa."
    ],
    [
      28.493,
      "Escala sin decimales",
      "d = ⌊código × 50 / 256⌋",
      "Cinco voltios son cincuenta décimas. Multiplica el código por cincuenta y divide entre doscientos cincuenta y seis. Como el producto ocupa dos bytes, basta con tomar el superior. Descartamos el resto, así que estamos truncando."
    ],
    [
      42.463,
      "Simula media escala",
      "P0 = 80h = 128",
      "El simulador nos permite inyectar el dato ya convertido. En Byte externo en puerto cero, escribe ocho cero y sal del campo. Es hexadecimal. Avanza dos pasos para liberar el puerto y leerlo. El acumulador contiene ciento veintiocho."
    ],
    [
      56.987,
      "Separa el producto",
      "128 × 50 = 1900h",
      "Avanza otros dos pasos. La multiplicación deja el byte bajo en el acumulador y el alto en el registro be. El producto es seis mil cuatrocientos. En hexadecimal, diecinueve, cero cero. El byte alto equivale a veinticinco en decimal."
    ],
    [
      71.148,
      "Interpreta la medida",
      "25 décimas = 2,5 V",
      "Con un paso más recuperas el resultado en el acumulador. Veinticinco décimas representan dos voltios y medio. Repite con el código máximo. Obtendrás cuarenta y nueve décimas, porque el último código está un escalón por debajo del extremo superior."
    ]
  ],
  [
    [
      0,
      "De la tecla al dígito",
      "Fila 0 × Columna 0",
      "Una matriz de cuatro filas y cuatro columnas permite leer dieciséis teclas con ocho pines. Vamos a detectar la tecla uno. Para saber qué fila tocamos, solo activamos una a la vez y observamos las columnas."
    ],
    [
      12.711,
      "Una fila a cero",
      "P1 = 1111 1110",
      "Conecta las filas a los cuatro bits inferiores del puerto uno y las columnas a los superiores. Escribe unos en las columnas para poder leerlas. Si la fila cero está a nivel bajo, la primera tecla lleva la columna del bit cuatro a cero."
    ],
    [
      26.787,
      "Dibuja el uno",
      "a…g → bits 0…6",
      "En un visualizador de ánodo común encendemos segmentos con ceros. Conecta el común al positivo y cada segmento a su salida mediante su propia resistencia. El uno necesita los segmentos be y ce. El punto decimal debe quedar apagado."
    ],
    [
      41.268,
      "Activa la primera fila",
      "P1.0 = 0",
      "Abre el ejemplo y pulsa Paso dos veces. El primer envío apaga el visualizador y el segundo activa la fila. El simulador no cablea la matriz automáticamente. Vamos a reproducir el efecto eléctrico de una tecla cerrada."
    ],
    [
      54.875,
      "Simula la columna",
      "P1.4 = 0",
      "En Puertos, pulsa el interruptor del bit cuatro del puerto uno. Cuando la columna está alta, el salto condicional repite la consulta. Con el interruptor cerrado, pulsa Paso y comprueba que ahora conseguimos salir de la espera."
    ],
    [
      68.567,
      "Muestra el resultado",
      "P2 = F9h → 1",
      "Pulsa Paso para enviar el patrón al puerto dos. Mira el uno en el visualizador. Para completar el teclado tendrías que recorrer las otras filas, confirmar la pulsación tras el rebote y esperar a que se suelte antes de contar otra."
    ]
  ],
  [
    [
      0,
      "¿Cuánto gira un paso?",
      "360° / 3,6° = 100",
      "El motor avanza porque cambiamos la dirección del campo magnético que produce el estator. Si cada paso equivale a tres coma seis grados, una vuelta requiere cien cambios de posición. La tabla de excitación tiene solo cuatro patrones y se repite."
    ],
    [
      14.929,
      "Separa lógica y potencia",
      "P1 → ULN2003 → Motor",
      "Para un motor unipolar usamos una etapa de potencia. Conecta cuatro bits del puerto uno a cuatro entradas del controlador y las salidas a las bobinas. El común del motor y el terminal de los diodos de protección van al positivo del motor. Une las masas."
    ],
    [
      30.243,
      "Dos fases activas",
      "0011 → 0110 → 1100 → 1001",
      "En paso completo con dos fases activas, cada patrón comparte una bobina con el siguiente. Una fase se desconecta y otra se incorpora. Si inviertes el orden de la tabla, inviertes el giro. El orden físico de los cables también importa."
    ],
    [
      44.681,
      "Lee el primer patrón",
      "P1 = 03h",
      "En la práctica hemos quitado las demoras para inspeccionar la secuencia a mano. Pulsa Paso y mira los cuatro bits de la derecha del puerto uno. Los dos primeros están altos. Aquí observamos las señales que entrarían al controlador."
    ],
    [
      58.288,
      "Sigue el campo",
      "P1 = 06h → 0Ch",
      "Avanza una vez. El bit uno sigue activo y el dos sustituye al cero. Avanza otra vez. Ahora quedan activos el dos y el tres. Si el motor vibra en vez de girar, comprueba la correspondencia de las fases y la cadencia."
    ],
    [
      71.276,
      "Cierra el ciclo",
      "100 × 10 ms = 1 s",
      "El cuarto paso completa la tabla. El salto permite repetirla. Para una vuelta por segundo, deja diez milisegundos entre pasos. Prueba el ejemplo de motor de la conferencia ocho en el selector del simulador. Ese programa sí incluye la tabla y la demora."
    ]
  ],
  [
    [
      0,
      "¿Quién atiende el botón?",
      "INT0 → 0003h",
      "Consultar un botón continuamente consume tiempo aunque nadie lo toque. Con una interrupción, la unidad central puede ejecutar su programa y atender el evento al recibir una solicitud. Vamos a cambiar un indicador por cada flanco de bajada."
    ],
    [
      14.737,
      "Tres permisos distintos",
      "IT0 = 1 · EX0 = 1 · EA = 1",
      "Conecta el pulsador entre el bit dos del puerto tres y masa, con la entrada en alto al soltarlo. Selecciona detección por flanco. Habilita la fuente externa cero y el permiso global. Los bits de prioridad deciden qué servicio puede interrumpir a otro."
    ],
    [
      29.56,
      "Vuelve al lugar correcto",
      "PC → Pila → RETI",
      "El procesador guarda la dirección de retorno en la pila y salta al vector. Si tu rutina modifica registros que el programa necesita, debes preservarlos. Al final usa el retorno de interrupción. También informa al hardware de que terminó el servicio."
    ],
    [
      44.361,
      "Prepara el flanco",
      "IE = 81h",
      "En la práctica, pulsa Paso tres veces. El salto inicial evita ejecutar el vector por accidente. Después seleccionamos flanco y habilitamos la fuente junto al permiso global. El programa principal queda esperando en un salto sobre sí mismo."
    ],
    [
      59.099,
      "Pulsa el interruptor",
      "P3.2 ↓ → INT0",
      "En la fila del puerto tres cierra el interruptor dos. Avanza con Paso hasta ver el contador en la dirección tres. Comprueba el puntero de pila. Ha crecido dos posiciones para guardar la dirección de retorno."
    ],
    [
      71.425,
      "Regresa al bucle",
      "P1.0 cambia una vez",
      "Ejecuta la inversión del bit y el retorno. El puntero recupera su valor inicial. Mantener pulsado el botón no genera otro flanco. Abre y vuelve a cerrar para repetir. Un botón físico puede rebotar y requerir filtrado."
    ]
  ],
  [
    [
      0,
      "Mide sin bloquear",
      "12 MHz / 12 = 1 MHz",
      "En el ochenta cincuenta y uno clásico, doce pulsos de reloj forman un ciclo de máquina. Con un cristal de doce megahercios, el temporizador avanza una vez por microsegundo. Como contador, en cambio, registra transiciones externas."
    ],
    [
      14.311,
      "Elige el modo",
      "Modo 1 · 16 bits",
      "El modo cero usa trece bits. El uno utiliza dieciséis. El dos recarga automáticamente un byte. El tres permite dividir el temporizador cero. Vamos a usar el modo uno para observar qué pasa al alcanzar el límite de dieciséis bits."
    ],
    [
      28.621,
      "Cuenta lo que falta",
      "65 536 − 4 = FFFCh",
      "Para esperar cuatro incrementos cargamos cuatro unidades menos que el módulo. El siguiente valor tras el máximo vuelve a cero y activa la bandera de desbordamiento. Para un milisegundo restaríamos mil en vez de cuatro."
    ],
    [
      41.375,
      "Configura sin arrancar",
      "TMOD = 01h",
      "Pulsa Paso tres veces. Hemos elegido temporizador cero en modo uno y cargado sus dos mitades. Busca los registros del temporizador. El bit de marcha todavía está a cero, así que puedes detenerte sin alterar la cuenta."
    ],
    [
      54.917,
      "Observa el avance",
      "TR0 = 1",
      "Pulsa Paso para arrancar. Avanza por las instrucciones vacías. Mira cómo cambia la mitad baja del contador. Cuenta ciclos de máquina, porque distintas instrucciones pueden consumir tiempos distintos. La velocidad de tus clics no interviene."
    ],
    [
      69.591,
      "Detecta el retorno a cero",
      "TF0 = 1",
      "Al llegar al desbordamiento, comprueba la bandera. Para repetir por consulta, detenemos el contador, borramos la bandera y recargamos. Para un reloj preciso considera también los ciclos de esa rutina o usa recarga automática y cuenta varios desbordamientos."
    ]
  ],
  [
    [
      0,
      "Una letra por un hilo",
      "TXD → RXD",
      "Vamos a transmitir la letra A. En una comunicación asíncrona no hay línea de reloj compartida. Cruza la salida de transmisión con la entrada de recepción del otro equipo y comparte masa. Verifica niveles compatibles. Una interfaz de tipo erre ese doscientos treinta y dos necesita adaptación."
    ],
    [
      17.703,
      "Desmonta la trama",
      "0  ·  10000010  ·  1",
      "La línea reposa en alto. Un cero marca el inicio. La letra A tiene código hexadecimal cuarenta y uno. Enviamos primero el bit menos significativo y terminamos con un uno de parada. Con ocho datos sin paridad empleamos diez tiempos de bit por letra."
    ],
    [
      32.845,
      "Ajusta la velocidad",
      "1 MHz / (32 × 26) ≈ 1202",
      "Con doce megahercios, temporizador uno en recarga automática y sin duplicación, dividimos el millón de ciclos por treinta y dos y por el número de cuentas. Con veintiséis cuentas obtenemos unos mil doscientos dos bits por segundo, cerca de mil doscientos."
    ],
    [
      48.415,
      "Configura el reloj",
      "TH1 = TL1 = E6h",
      "En la práctica, pulsa Paso cinco veces. Cargamos doscientos cincuenta y seis menos veintiséis en ambos registros, seleccionamos el puerto serie en modo uno con recepción habilitada y arrancamos el temporizador. El primer intervalo ya tiene la longitud prevista."
    ],
    [
      64.368,
      "Escribe en el búfer",
      "SBUF ← 41h",
      "Pulsa Paso una vez más. Escribir en el registro de datos inicia la transmisión. La línea siguiente consulta la bandera de envío. Con el temporizador parado el programa quedaría esperando. No intentes recorrer a mano miles de ciclos."
    ],
    [
      78.465,
      "Comprueba el terminal",
      "TX → A",
      "Pulsa Ejecutar y después Pausa. En el terminal debe aparecer una sola A. El programa borra la bandera por software y se queda en el salto final. Cambia el código por cuarenta y dos hexadecimal, ensambla de nuevo y comprueba qué letra llega."
    ]
  ],
  [
    [
      0,
      "Un mando por serie",
      "Terminal → UART → P1",
      "Ya sabemos enviar una letra. Ahora construiremos un sistema que recibe una orden, enciende el indicador y devuelve la orden como confirmación. Usaremos el carácter uno. Su código es cuarenta y nueve decimal, no el número uno."
    ],
    [
      13.841,
      "Dos causas y un vector",
      "RI · TI → 0023h",
      "Recepción y transmisión comparten el vector serie. Al entrar hay que averiguar qué bandera está activa. Leer el registro de datos obtiene el byte recibido. Escribir en la misma dirección carga un búfer distinto, el de transmisión."
    ],
    [
      27.619,
      "Diseña el protocolo",
      "31h → LED + eco",
      "Nuestro protocolo acepta únicamente el carácter uno. La rutina borra la bandera de recepción, compara el dato y solo entonces pone el pin a cero y responde. El acumulador y el estado se reservan para esta rutina porque el programa principal solo espera."
    ],
    [
      43.188,
      "Arranca el receptor",
      "SCON = 50h · IE = 90h",
      "Abre la práctica. Pulsa Ejecutar. El temporizador genera la velocidad de la clase anterior. Hemos habilitado la interrupción serie y la recepción. Busca la entrada del terminal. El puerto uno empieza con todos sus bits altos."
    ],
    [
      56.581,
      "Prueba una orden inválida",
      "0 → sin respuesta",
      "Escribe el carácter cero y pulsa el botón de envío al micro. No debe aparecer un eco transmitido ni cambiar el pin. Al terminar el servicio, la bandera queda limpia y el programa espera una nueva orden."
    ],
    [
      68.759,
      "Confirma la respuesta",
      "1 → P1.0 = 0 → 1",
      "Envía ahora el carácter uno y pulsa Pausa tras recibir el eco. Comprueba el bit cero del puerto uno. Cuando termina de enviar, el mismo vector atiende la bandera de transmisión y la borra. Sin esa limpieza entraríamos una y otra vez en la rutina."
    ]
  ],
  [
    [
      0,
      "Del código C al pin",
      "C → SDCC → 8051",
      "Vamos a repetir la práctica del diodo en lenguaje ce. El compilador debe conocer qué bit físico representa la variable que escribimos. Por eso incluimos la cabecera del dispositivo. Una variable ordinaria en memoria no cambiaría el puerto."
    ],
    [
      14.289,
      "Elige dónde guardar",
      "__data · __xdata · __code",
      "En este compilador podemos distinguir datos internos, datos externos y constantes de programa. Una tabla fija de segmentos puede vivir en memoria de código. Si una interrupción cambia una variable que consulta el programa principal, declara esa variable como volátil."
    ],
    [
      30.307,
      "No pierdas un evento",
      "volatile ≠ operación atómica",
      "Volátil obliga a respetar los accesos, pero no evita que una interrupción llegue entre dos lecturas de un contador de dieciséis bits. Protege la copia compartida cuando sea necesario y restaura el estado previo de las interrupciones."
    ],
    [
      44.468,
      "Escribe el programa",
      "led.c",
      "Guarda este archivo como led punto ce. Dentro de la función principal asignamos cero y después uno al mismo bit del puerto. El bucle infinito mantiene la última salida. Observa el guion bajo en el nombre que define la cabecera."
    ],
    [
      58.181,
      "Compila y compara",
      "sdcc -mmcs51 led.c",
      "En una terminal, dentro de la carpeta del archivo, ejecuta el comando de pantalla. Abre el archivo de ensamblador generado y busca la función principal. Encontramos las instrucciones que borran y activan el bit, seguidas de un salto sobre sí mismo."
    ],
    [
      73.089,
      "Verifica en el IDE",
      "CLR → SETB → SJMP",
      "La práctica web contiene el cuerpo equivalente en ensamblador, sin el arranque del compilador. Avanza dos pasos y observa el puerto uno. Para ver el destello a simple vista, intercala una espera con temporizador entre las dos escrituras. Ya puedes combinar los módulos del curso."
    ]
  ]
];
