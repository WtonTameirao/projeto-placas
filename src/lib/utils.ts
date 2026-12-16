import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export const WHATSAPP_NUMBER = '5511999999999';

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  hero: 'Olá! Gostaria de adquirir minha placa de avaliação Google com NFC e QR Code.',
  buyOne: 'Olá! Tenho interesse em comprar 1 unidade da Placa Personalizada por R$ 65,00.',
  kit: 'Olá! Tenho interesse no Kit Empresarial de 10 placas por R$ 140,00.',
  cta: 'Olá! Quero fazer meu pedido de placa de avaliação Google personalizada pelo WhatsApp.',
  howItWorks: 'Olá! Gostaria de saber mais sobre como funciona a placa de avaliação Google NFC e QR Code.',
} as const;

export const SECTIONS = {
  hero: 'hero',
  howItWorks: 'como-funciona',
  benefits: 'beneficios',
  product: 'produto',
  segments: 'para-quem-e',
  offer: 'oferta',
  faq: 'perguntas-frequentes',
  cta: 'cta-final',
} as const;