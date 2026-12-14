// Programas autocontenidos. Los números de práctica se mantienen estables en los enlaces.
const microLabs = [
  ["El ciclo de instrucción", 1, `MOV A,#5
ADD A,#3
SJMP $`],
  ["Bancos, RAM y pila", 2, `MOV 08h,#55h
MOV A,#0AAh
PUSH ACC
MOV SP,#3Fh
PUSH ACC
SJMP $`],
  ["Direccionamiento y bucles", 3, `MOV 30h,#2
MOV 31h,#3
MOV 32h,#4
MOV R0,#30h
MOV R7,#3
CLR A
suma: ADD A,@R0
INC R0
DJNZ R7,suma
SJMP $`],
  ["Puertos y LED en Proteus", 4, `CLR P1.0
SETB P1.0
SJMP $`],
  ["Conversión A/D", 4, `MOV P0,#0FFh
MOV A,P0
MOV B,#50
MUL AB
MOV A,B
SJMP $`],
  ["Teclado y display", 4, `MOV P2,#0FFh
MOV P1,#0FEh
leer: JB P1.4,leer
MOV P2,#0F9h
SJMP $`],
  ["Motor paso a paso", 4, `giro: MOV P1,#03h
MOV P1,#06h
MOV P1,#0Ch
MOV P1,#09h
SJMP giro`],
  ["Interrupciones externas", 5, `ORG 0
LJMP inicio
ORG 3
CPL P1.0
RETI
ORG 30h
inicio: SETB IT0
MOV IE,#81h
SJMP $`],
  ["Temporizadores", 6, `MOV TMOD,#1
MOV TH0,#0FFh
MOV TL0,#0FCh
SETB TR0
NOP
NOP
NOP
NOP
CLR TR0
CLR TF0
SJMP $`],
  ["Transmisión UART", 7, `MOV TMOD,#20h
MOV TH1,#0E6h
MOV TL1,#0E6h
MOV SCON,#50h
SETB TR1
MOV SBUF,#41h
espera: JNB TI,espera
CLR TI
SJMP $`],
  ["Control por puerto serie", 7, `ORG 0
LJMP inicio
ORG 23h
JNB RI,enviado
CLR RI
MOV A,SBUF
CJNE A,#31h,salir
CLR P1.0
MOV SBUF,A
salir: RETI
enviado: CLR TI
RETI
ORG 40h
inicio: MOV TMOD,#20h
MOV TH1,#0E6h
MOV TL1,#0E6h
MOV SCON,#50h
SETB TR1
MOV IE,#90h
SJMP $`],
  ["C con SDCC", 8, `; Cuerpo equivalente de main
CLR P1.0
SETB P1.0
SJMP $`]
];

// Pistas concisas para tener a mano mientras se trabaja en el IDE.
const instruccionesLab = [
  ["Ensambla y localiza los bytes 74 05 en 0000h.", "Pulsa F7. Comprueba A = 05h y PC = 0002h.", "Avanza otro paso. A debe valer 08h y PC, 0004h. Usa Atrás para repetir."],
  ["Da un paso y busca 55h en la fila 00, columna 8, de la RAM.", "Da dos pasos. SP vale 08h y el primer PUSH ha sobrescrito la marca con AAh.", "Da dos pasos más. Verifica que el segundo PUSH escribe en 40h."],
  ["Pulsa F7 seis veces. R0 apunta a 30h y R7 vale 03h.", "Avanza tres pasos. Comprueba A = 02h, R0 = 31h y R7 = 02h.", "Pulsa la línea SJMP $ en el listado para marcarla y luego Ejecutar. A debe valer 09h."],
  ["Un paso ejecuta CLR P1.0. El LED externo activo en bajo se encendería.", "Otro paso ejecuta SETB P1.0 y apaga el LED. Descarga el .hex para Proteus.", "En Proteus 8 crea un esquema con New Project. Pulsa P y coloca 80C51, RES y LED. Conecta +5 V → 1 kΩ → ánodo del LED, cátodo → P1.0. Alimenta el micro, conecta GND y fija EA a +5 V para usar código interno. Haz doble clic en el micro, elige el .hex en Program File, fija 12 MHz y usa Debug → Start VSM Debugging para observar ambas escrituras."],
  ["Escribe 80 en Byte externo en P0, sal del campo y avanza dos pasos. A = 80h.", "Avanza dos pasos para ejecutar MUL AB. B:A = 1900h.", "Copia B en A con otro paso. 19h son 25 décimas. Repite con FFh."],
  ["Avanza dos pasos. P2 apaga los segmentos y P1.0 selecciona la primera fila.", "En Puertos cierra el interruptor de P1.4 y da un paso para salir de la espera.", "Da un paso más. El display de ánodo común en P2 debe mostrar 1."],
  ["Da un paso. En P1, el patrón 03h activa las dos primeras fases.", "Avanza dos pasos para observar 06h y 0Ch.", "El cuarto paso escribe 09h. Compara con el ejemplo C8 del selector, que incluye la demora."],
  ["Pulsa F7 tres veces. Verifica IE = 81h e IT0 = 1.", "Cierra el interruptor P3.2 y da un paso. PC salta a 0003h y SP sube a 09h.", "Ejecuta CPL y RETI. Comprueba P1.0 y SP. Abre y cierra el interruptor para repetir."],
  ["Da tres pasos. Comprueba TMOD = 01h y TH0:TL0 = FFFCh.", "Activa TR0 con un paso más. Avanza por los NOP y sigue TL0.", "Observa TF0 = 1 al pasar por cero. Detén T0 y borra la bandera con las dos instrucciones CLR."],
  ["Usa el ciclo de 1 µs y pulsa F7 cinco veces. TH1 vale E6h y el temporizador está en marcha.", "Un paso más escribe 41h en SBUF. Mira el estado de UART.", "Pulsa Ejecutar y luego Pausa. Busca A en el terminal y prueba a sustituir 41h por 42h."],
  ["Pulsa Ejecutar y localiza el campo Enviar al 8051 en el terminal.", "Escribe 0 y pulsa Enviar. P1.0 sigue alto y no hay eco.", "Escribe 1 y pulsa Enviar. Tras recibir el eco, pulsa Pausa y verifica P1.0 = 0."],
  ["Descarga led.c de la clase. El IDE web ejecuta el cuerpo equivalente en ASM.", "Con SDCC instalado, ejecuta sdcc -mmcs51 led.c y busca _main en led.asm.", "En el IDE web da dos pasos. P1.0 baja y vuelve a subir, igual que con las asignaciones en C."]
];

// Cierre de la clase 12. El byte en P0 representa una conversión ya terminada.
const proyectoFinal = {
  name: "Proyecto final · Voltímetro serie",
  seg: "-1",
  pasos: [
    "Selecciona 1 µs por ciclo. En Byte externo en P0 escribe 80 (hexadecimal) y sal del campo.",
    "Pulsa Ejecutar. Cada 100 ms simulados, el terminal recibe 2,5 seguido de un espacio. Prueba también 00 y FF mientras se ejecuta.",
    "Haz una pausa. En RAM, 30h y 31h dividen los desbordamientos de T0. Sigue el programa desde la etiqueta medir para comprobar la conversión."
  ],
  src: `ORG 0
LJMP inicio

ORG 000Bh       ; Timer 0. DJNZ no modifica A ni CY.
DJNZ 30h,finISR
MOV 30h,#100
DJNZ 31h,finISR
MOV 31h,#4
SETB 00h        ; bit 0 de RAM[20h]
finISR: RETI

ORG 0040h
inicio: MOV P0,#0FFh
MOV 30h,#100
MOV 31h,#4
CLR 00h
MOV TMOD,#22h   ; ambos en modo 2
MOV TH0,#6      ; T0 cada 250 us
MOV TL0,#6
MOV TH1,#0E6h   ; T1 para UART a 1202 bit/s aprox.
MOV TL1,#0E6h
MOV SCON,#50h
SETB TR1
MOV IE,#82h     ; EA y ET0
SETB TR0

esperar: JBC 00h,medir
SJMP esperar
medir: MOV A,P0
MOV B,#50
MUL AB
MOV A,B         ; decimas = byte alto
MOV B,#10
DIV AB          ; A = entero, B = fraccion
ADD A,#30h
LCALL enviar
MOV A,#2Ch
LCALL enviar
MOV A,B
ADD A,#30h
LCALL enviar
MOV A,#20h
LCALL enviar
SJMP esperar

enviar: MOV SBUF,A
esperaTx: JNB TI,esperaTx
CLR TI
RET`
};
