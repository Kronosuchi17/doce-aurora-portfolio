/**
 * PIX Payload Generator adhering to the Central Bank of Brazil (BACEN) EMV-QRCPS standard.
 * Generates valid "PIX Copia e Cola" strings and QR Code URLs.
 */

export interface PixAccountDetails {
  key: string;
  name: string;
  city: string;
  bank: string;
  phoneDisplay: string;
}

export const ATELIE_PIX_CONFIG: PixAccountDetails = {
  key: 'pix@doceaurora.example',
  name: 'ATELIE DOCE AURORA',
  city: 'FORTALEZA',
  bank: 'Banco Exemplo',
  phoneDisplay: 'pix@doceaurora.example'
};

/**
 * Calculates CRC16 CCITT-FALSE checksum for the PIX EMV string.
 */
function calculateCrc16(payload: string): string {
  let crc = 0xffff;
  const polynomial = 0x1021;

  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ polynomial) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }

  return crc.toString(16).toUpperCase().padStart(4, '0');
}

/**
 * Formats an EMV tag with ID, two-digit length, and value.
 */
function formatEmv(id: string, value: string): string {
  const len = value.length.toString().padStart(2, '0');
  return `${id}${len}${value}`;
}

/**
 * Removes special characters and accents to ensure EMV compliance.
 */
function sanitizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9 ]/g, '')
    .trim();
}

/**
 * Generates a standard BACEN PIX Copia e Cola payload.
 */
export function generatePixPayload(
  amount: number,
  txId: string = '***',
  pixDetails: PixAccountDetails = ATELIE_PIX_CONFIG
): string {
  const sanitizedName = sanitizeText(pixDetails.name).slice(0, 25);
  const sanitizedCity = sanitizeText(pixDetails.city).slice(0, 15);
  const cleanTxId = txId.replace(/[^a-zA-Z0-9]/g, '').slice(0, 25) || '***';
  const formattedAmount = amount > 0 ? amount.toFixed(2) : '';

  // Merchant Account Information (Tag 26)
  const gui = formatEmv('00', 'br.gov.bcb.pix');
  const key = formatEmv('01', pixDetails.key);
  const tag26 = formatEmv('26', `${gui}${key}`);

  // Additional Data (Tag 62)
  const tag05 = formatEmv('05', cleanTxId);
  const tag62 = formatEmv('62', tag05);

  let rawPayload = 
    formatEmv('00', '01') + // Format indicator
    formatEmv('01', '12') + // Dynamic point of initiation (12)
    tag26 +
    formatEmv('52', '0000') + // Merchant Category Code
    formatEmv('53', '986') + // Currency: BRL (986)
    (formattedAmount ? formatEmv('54', formattedAmount) : '') +
    formatEmv('58', 'BR') + // Country Code
    formatEmv('59', sanitizedName) + // Merchant Name
    formatEmv('60', sanitizedCity) + // Merchant City
    tag62 +
    '6304'; // CRC16 placeholder

  const crc = calculateCrc16(rawPayload);
  return `${rawPayload}${crc}`;
}

/**
 * Generates an image URL for the QR code.
 */
export function getPixQrCodeUrl(payload: string, size: number = 240): string {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&margin=8&data=${encodeURIComponent(payload)}`;
}

/**
 * Generates a pre-filled WhatsApp message URL to send proof of payment directly to the atelier.
 */
export function generateWhatsAppProofUrl(
  orderId: string,
  customerName: string,
  total: number,
  scheduledDate?: string,
  phone: string = '5585900000000'
): string {
  const dateFormatted = scheduledDate ? ` para a data *${scheduledDate}*` : '';
  const message = `Olá, Chef Aurora! 👋🧁\n\nAcabei de realizar a encomenda *#${orderId}* no valor de *R$ ${total.toFixed(2).replace('.', ',')}*${dateFormatted} em nome de *${customerName}*.\n\nEstou enviando o comprovante do PIX por aqui para confirmação! ✨`;
  
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
