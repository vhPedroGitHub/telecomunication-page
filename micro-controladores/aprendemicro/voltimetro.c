// SDCC para MCS-51 clásico a 12 MHz. P0 recibe el byte digital de un ADC.
#include <8051.h>

static volatile __bit pendiente;
static unsigned char grupo = 100, bloques = 4;

void tick(void) __interrupt (1) {
    if (--grupo == 0) {
        grupo = 100;
        if (--bloques == 0) {
            bloques = 4;
            pendiente = 1;
        }
    }
}

static void enviar(unsigned char dato) {
    SBUF = dato;
    while (!TI) {}
    TI = 0;
}

void main(void) {
    P0 = 0xFF;
    pendiente = 0;
    TMOD = 0x22;
    TH0 = TL0 = 6;
    TH1 = TL1 = 0xE6;
    SCON = 0x50;
    TR1 = 1;
    IE = 0x82;
    TR0 = 1;
    for (;;) {
        if (pendiente) {
            unsigned char decimas;
            pendiente = 0;
            decimas = (P0 * 50u) >> 8;
            enviar('0' + decimas / 10);
            enviar(',');
            enviar('0' + decimas % 10);
            enviar(' ');
        }
    }
}
