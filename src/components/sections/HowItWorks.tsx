import { motion } from 'framer-motion';
import { Smartphone, Wifi, QrCode, CheckCircle } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '@/lib/utils';

const STEPS = [
  {
    number: '01',
    icon: Wifi,
    title: 'APROXIME',
    description: 'O cliente aproxima o celular da placa com tecnologia NFC.',
    detail: 'Sem necessidade de app. A leitura é nativa na maioria dos smartphones modernos.',
  },
  {
    number: '02',
    icon: Smartphone,
    title: 'ACESSE',
    description: 'O smartphone abre automaticamente o link personalizado de avaliação.',
    detail: 'Direcionado direto para seu perfil no Google Maps/Meu Negócio.',
  },
  {
    number: '03',
    icon: CheckCircle,
    title: 'AVALIE',
    description: 'O cliente deixa a avaliação em poucos segundos.',
    detail: 'Processo fluido que aumenta a conversão de avaliações reais.',
  },
];

const ALTERNATIVE = {
  title: 'Leitura alternativa por QR Code',
  description: 'Caso o celular não tenha NFC, basta apontar a câmera para o QR Code impresso na placa. Mesma experiência, mesmo resultado.',
};

export function HowItWorks() {
  return (
    <Section id="como-funciona" bgVariant="neutral" padding="xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="inline-block px-4 py-2 rounded-full bg-primary-light text-primary-light font-semibold text-sm mb-4">
          Processo simples
        </span>
        <h2 className="section-title">Mais praticidade para receber avaliações.</h2>
        <p className="section-subtitle">
          Três passos rápidos separam seu cliente de uma avaliação no Google.
          Sem cadastro, sem complicação.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {STEPS.map((step, index) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
          >
            <Card className="h-full relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <div className="w-12 h-12 bg-accent rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-accent/30">
                  {step.number}
                </div>
              </div>

              <div className="pt-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-accent-light rounded-2xl flex items-center justify-center">
                  <step.icon className="w-8 h-8 text-accent" />
                </div>

                <h3 className="text-xl font-bold text-primary-dark mb-2">{step.title}</h3>
                <p className="text-neutral-600 mb-4">{step.description}</p>
                <p className="text-neutral-500 text-sm italic">{step.detail}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* QR Code Alternative */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-16"
      >
        <Card className="max-w-2xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <QrCode className="w-8 h-8 text-accent" />
            <h3 className="text-xl font-bold text-primary-dark">{ALTERNATIVE.title}</h3>
          </div>
          <p className="text-neutral-600 mb-6">{ALTERNATIVE.description}</p>
          <a
            href={getWhatsAppUrl(WHATSAPP_MESSAGES.howItWorks)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-accent font-semibold hover:text-accent-dark transition-colors"
          >
            Saiba mais no WhatsApp
          </a>
        </Card>
      </motion.div>
    </Section>
  );
}