// Por clase, un concepto, un cálculo y una pregunta de transferencia para el examen del bloque.
// En las preguntas de selección la primera opción es la válida antes de barajar.
const retos = [
  [
    ["¿Qué señala el PC al terminar una instrucción ordinaria?", ["El siguiente byte de código", "El dato del acumulador", "El último operando"], "El PC recorre la memoria de programa. La ALU deja el resultado en A."],
    ["Desde 0000h se ejecutan tres instrucciones consecutivas de dos bytes. ¿Qué valor decimal tiene el PC?", 6, "Cada instrucción ocupa dos posiciones. Suma 2 + 2 + 2."],
    ["¿Qué bus identifica la celda que se va a leer?", ["Direcciones", "Datos", "Control"], "La dirección selecciona la celda. El bus de datos transporta el contenido."]
  ],
  [
    ["¿Por qué puede corromperse R0 del banco 1 al hacer PUSH tras el reset?", ["Coincide con 08h", "El banco activo cambia", "Se borra la ROM"], "SP arranca en 07h y aumenta antes de guardar."],
    ["Si SP vale 63 en decimal, ¿en qué dirección decimal se escribe el segundo PUSH?", 65, "Las escrituras caen en 64 y 65."],
    ["¿Qué cambia al seleccionar otro banco mediante PSW?", ["Las celdas asociadas a R0–R7", "La dirección del vector de reset", "El tamaño de la pila"], "Cada banco asigna ocho bytes distintos a los mismos nombres."]
  ],
  [
    ["R0 contiene 30h y la RAM en 30h contiene 7. ¿Cómo lees el 7 a través del puntero?", ["MOV A,@R0", "MOV A,#30h", "MOV A,R0"], "La arroba usa el contenido del registro como dirección."],
    ["Un bucle suma 4 en cada vuelta. Si R7 empieza en 5, A en 0 y se usa DJNZ R7 al final, ¿cuánto queda en A?", 20, "Se suma cinco veces antes de que R7 llegue a cero."],
    ["¿Cuántas veces se ejecuta el cuerpo si R7 comienza en 0 y el final es DJNZ R7,bucle?", ["256", "0", "255"], "El primer decremento produce 255. Se necesitan otros 255 para llegar a cero."]
  ],
  [
    ["Con el ánodo hacia +5 V mediante R y el cátodo en P1.0, ¿qué enciende el LED?", ["CLR P1.0", "SETB P1.0", "MOV P1,#0FFh"], "El pin a nivel bajo permite que circule corriente hacia masa."],
    ["Con 5 V, caída de 2 V y 1 kΩ, ¿cuántos mA circulan idealmente?", 3, "La resistencia tiene 3 V entre sus extremos. Divide por 1000 Ω y convierte a mA."],
    ["El LED apenas destella con CLR seguido de SETB. ¿Cómo lo investigas?", ["Depurar paso a paso", "Eliminar la resistencia", "Elevar la frecuencia"], "El pulso puede durar solo un ciclo. Inspecciona cada escritura por separado."]
  ],
  [
    ["¿Qué señal del ADC0801 indica el final de conversión?", ["/INTR", "/WR", "/RD"], "Con el chip seleccionado, /WR inicia, /INTR indica fin y /RD habilita el dato."],
    ["Con la escala de 0 a 5 V, ¿cuántas décimas da el código 64 al truncar?", 12, "64 × 50 / 256 = 12,5. El byte alto conserva 12."],
    ["Después de MUL AB, ¿qué representa B al multiplicar el código por 50?", ["La parte entera del producto dividido por 256", "El resto de dividir por 256", "El producto completo"], "B es el byte alto del producto. El resto queda en A."]
  ],
  [
    ["¿Qué hace una tecla entre una fila a cero y una columna liberada?", ["Baja la columna", "Sube la columna", "Activa una interrupción serie"], "El contacto une la columna al nivel bajo de la fila seleccionada."],
    ["¿Cuántas líneas necesitas para explorar una matriz de 3 filas y 4 columnas?", 7, "Usa una línea por fila y una por columna."],
    ["Con ánodo común, ¿qué bits pones a cero para mostrar 1 si a corresponde al bit 0?", ["1 y 2", "0 y 1", "6 y 7"], "Los segmentos b y c son los dos verticales de la derecha."]
  ],
  [
    ["¿Cómo inviertes el giro conservando el cableado?", ["Recorro la tabla al revés", "Duplico la demora", "Repito siempre 03h"], "Invertir la sucesión invierte la rotación del campo."],
    ["Si el motor avanza 1,8 grados por paso, ¿cuántos pasos forman una vuelta?", 200, "Divide 360 entre 1,8."],
    ["¿Qué función cumple el ULN2003?", ["Conmutar la corriente de las bobinas", "Contar pasos automáticamente", "Generar una tabla de fases"], "La etapa de potencia evita exigir a los pines la corriente del motor."]
  ],
  [
    ["¿Cómo terminas el servicio de INT0?", ["RETI", "RET", "SJMP $"], "RETI recupera el PC e informa al controlador del fin del servicio."],
    ["Si SP vale 15 en decimal, ¿cuánto vale al entrar en la rutina antes de otros PUSH?", 17, "La dirección de retorno ocupa dos bytes."],
    ["IT0 y EX0 valen 1 pero EA vale 0. ¿Qué ocurre ante un flanco descendente?", ["No se entra al servicio mientras EA siga a cero", "Se ejecuta el vector serie", "El PC salta inmediatamente a 0003h"], "EA es el permiso global. Configurar solo la fuente no basta."]
  ],
  [
    ["¿Qué modo de Timer 0 ofrece recarga automática de 8 bits?", ["2", "1", "0"], "En modo 2, TL0 vuelve a cargarse desde TH0."],
    ["¿Qué precarga decimal da 1000 incrementos en modo 1?", 64536, "El desbordamiento llega tras 65 536 menos la precarga."],
    ["Con el 8051 clásico a 12 MHz, ¿cuánto duran 250 incrementos como temporizador?", ["250 µs", "3 ms", "250 ms"], "Un ciclo de 12 pulsos dura 1 µs. No incluimos el tiempo del software."]
  ],
  [
    ["¿Qué bit de datos sale primero en UART modo 1?", ["El menos significativo", "El más significativo", "El de paridad"], "Tras el inicio sale D0 y al final D7 y la parada."],
    ["A 1200 bits/s y 10 bits por trama, ¿cuántas letras por segundo caben sin pausas?", 120, "Cada letra ocupa inicio, ocho datos y parada."],
    ["Con TH1 = 230 decimal en modo 2, ¿cuántos incrementos hay entre recargas?", ["26", "230", "32"], "La cuenta se reinicia al desbordar. Calcula 256 − 230."]
  ],
  [
    ["¿Cómo distingues recepción y transmisión en el vector serie?", ["Compruebo RI y TI", "Leo únicamente SP", "Consulto TF0"], "Ambas causas comparten vector. Hay que atender y limpiar las banderas correspondientes."],
    ["¿Qué valor decimal tiene la orden ASCII 31h?", 49, "3 × 16 + 1 = 49. El carácter ‘1’ y el número 1 son diferentes."],
    ["¿Qué ocurre si dejas TI activa después del servicio con las interrupciones habilitadas?", ["Se vuelve a solicitar servicio", "Se borra sola al salir", "Se transmite automáticamente otro byte"], "El software debe limpiar TI. Solo escribir en SBUF inicia un nuevo envío."]
  ],
  [
    ["¿Qué modificador usarías para un dato que cambia una interrupción y consulta el programa principal?", ["volatile", "const", "unsigned"], "volatile conserva los accesos observables. No protege una operación de varios pasos."],
    ["¿Cuántos bytes de 8 bits hay en un contador de 16 bits?", 2, "La lectura puede dividirse en dos accesos. Una interrupción entre ambos podría mezclar valores."],
    ["¿Dónde guardar una tabla fija para ahorrar RAM interna con SDCC?", ["__code", "__data", "En SP"], "El espacio de programa puede alojar datos de solo lectura."]
  ]
];

// El simulador ejecuta una sola instrucción. Se evalúa el efecto observado, no la ortografía.
const programas = [
  ["A contiene 5. Súmale 4 para obtener 9.", "MOV A,#5", "ADD A,#4", "ACC", 9],
  ["Prepara SP para que el próximo PUSH escriba en 40h.", "", "MOV SP,#3Fh", "SP", 63],
  ["Carga en A el valor de RAM al que apunta R0.", "MOV 30h,#21h\nMOV R0,#30h", "MOV A,@R0", "ACC", 33],
  ["Enciende el LED activo en bajo de P1.0. Conserva los demás bits.", "", "CLR P1.0", "P1", 254],
  ["Multiplica A por B para dejar 25 decimal en el byte alto.", "MOV A,#80h\nMOV B,#50", "MUL AB", "B", 25],
  ["Muestra el 1 en P2 con ánodo común y el punto apagado.", "", "MOV P2,#0F9h", "P2", 249],
  ["Envía a P1 el patrón que sigue a 06h en la secuencia del vídeo.", "MOV P1,#06h", "MOV P1,#0Ch", "P1", 12],
  ["Habilita solo INT0 y el permiso global en IE.", "", "MOV IE,#81h", "IE", 129],
  ["Carga el byte bajo para empezar a contar desde FFFCh.", "MOV TH0,#0FFh", "MOV TL0,#0FCh", "TL0", 252],
  ["Carga en TH1 la recarga para 26 incrementos en modo 2.", "MOV TMOD,#20h", "MOV TH1,#0E6h", "TH1", 230],
  ["Habilita solo el puerto serie y el permiso global en IE.", "", "MOV IE,#90h", "IE", 144],
  ["Traduce P1_0 = 1 al ensamblador, sin cambiar los demás pines.", "MOV P1,#0A0h", "SETB P1.0", "P1", 161]
];

// Casos adicionales para distinguir el cálculo de escribir directamente el resultado.
const variantes = {
  1: ["MOV A,#13", 17],
  3: ["MOV 35h,#7\nMOV R0,#35h", 7],
  4: ["MOV P1,#55h", 84],
  5: ["MOV A,#64\nMOV B,#50", 12],
  12: ["MOV P1,#0F0h", 241]
};

function probarLinea(linea, programa) {
  const salida = ejecutarCaso(linea, programa);
  const variante = variantes[programas.indexOf(programa)+1];
  if (!salida[0] || !variante) return salida;
  const [inicio, esperado] = variante;
  const prueba = ejecutarCaso(linea, [null, inicio, programa[2], programa[3], esperado]);
  return prueba[0] ? salida : [false, "Con otra entrada (" + inicio.replace("\n", ", ") + ") la operación falla. " + prueba[1]];
}

function ejecutarCaso(linea, programa) {
  const [, inicio, ejemplo, registro, esperado] = programa;
  const asm = Sim8051.assemble(inicio + "\n" + linea);
  if (asm.errors.length) return [false, "No se pudo ensamblar. " + asm.errors[0].msg];
  const cpu = new Sim8051.CPU();
  cpu.load(asm);
  const pasos = inicio ? inicio.split("\n").length + 1 : 1;
  for (let i = 0; i < pasos; i++) cpu.step(false);
  const obtenido = cpu.sfr[Sim8051.SFR[registro]];
  const bien = obtenido === esperado;
  const valor = n => Sim8051.hex2(n) + "h";
  return [bien, registro + " = " + valor(obtenido) + (bien ? "." :
    ". Se esperaba " + valor(esperado) + ". Prueba con " + ejemplo + ".")];
}
