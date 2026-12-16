import { motion } from 'framer-motion';
import { Truck, ShieldCheck, Gift } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '@/lib/utils';

interface Plan {
  name: string;
  price: string;
  details: string[];
  buttonLabel: string;
  buttonMessage: string;
  featured?: boolean;
}

const PLANS: Plan[] = [
  {
    name: 'PLACA PERSONALIZADA',
    price: 'R$ 65,00',
    details: [
      '1 unidade personalizada',
      'Nome, logotipo e link de avaliação',
      'Tecnologia NFC e QR Code',
      'Acabamento em acrílico cristal',
    ],
    buttonLabel: 'COMPRAR 1 UNIDADE',
    buttonMessage: WHATSAPP_MESSAGES.buyOne,
  },
  {
    name: 'KIT EMPRESARIAL',
    price: 'R$ 140,00',
    details: [
      '10 unidades personalizadas',
      'Nome, logotipo e link de avaliação',
      'Tecnologia NFC e QR Code',
      'Acabamento em acrílico cristal',
    ],
    buttonLabel: 'QUERO O KIT COM 10',
    buttonMessage: WHATSAPP_MESSAGES.kit,
    featured: true,
  },
];

const BADGES = [
  { icon: Truck, label: 'Envio para todo o Brasil' },
  { icon: ShieldCheck, label: 'Pagamento seguro' },
  { icon: Gift, label: 'Suporte incluído' },
];

export function Offer() {
  return (
    <Section id="oferta" bgVariant="neutral" padding="xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="inline-block px-4 py-2 rounded-full bg-accent-light text-accent font-semibold text-sm mb-4">
          Oferta especial
        </span>
        <h2 className="section-title">Leve mais tecnologia para o seu atendimento!</h2>
        <p className="section-subtitle">
          Escolha a opção que melhor se adequa ao seu negócio e comece a
          receber mais avaliações no Google.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {PLANS.map((plan) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className={`h-full p-8 relative flex flex-col ${
              plan.featured
                ? 'border-2 border-accent ring-1 ring-accent bg-white/90'
                : 'border-neutral-100'
            }`}>
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-white rounded-full px-4 py-1 text-xs font-bold tracking-wider shadow-lg shadow-accent/40">
                  Mais popular
                </div>
              )}

              <h3 className="text-lg font-bold text-primary-dark mb-2 tracking-tight">
                {plan.name}
              </h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-3xl md:text-4xl font-bold text-primary-dark">{plan.price}</span>
                <span className="text-neutral-500 text-sm">por unidade</span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.details.map((detail, i) => (
                  <li key={i} className="flex items-start gap-3 text-neutral-600 text-sm">
                    <div className="w-5 h-5 bg-accent-light rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-accent text-[10px] font-bold">✓</span>
                    </div>
                    {detail}
                  </li>
                ))}
              </ul>

              <Button
                variant="primary"
                size="lg"
                as="a"
                href={getWhatsAppUrl(plan.buttonMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-4 ${
                  plan.featured ? 'bg-accent hover:bg-accent-dark shadow-lg shadow-accent/30' : ''
                }`}
              >
                {plan.buttonLabel}
              </Button>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-neutral-500 text-sm">
          {BADGES.map((badge, i) => (
            <div key={i} className="flex items-center gap-2">
              <badge.icon className="w-4 h-4" />
              <span>{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}