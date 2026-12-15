// Datos de contacto que usan varias páginas.
// WhatsApp: +52 722 241 1126 (pedido por Bruno el 30-nov).

export const WHATSAPP_NUMBER = '527222411126';

/** Enlace a WhatsApp con un mensaje ya escrito (opcional). */
export const whatsappLink = (message?: string) =>
  `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}${
    message ? `&text=${encodeURIComponent(message)}` : ''
  }`;
