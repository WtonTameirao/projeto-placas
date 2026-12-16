import { motion } from 'framer-motion';
import {
  Link,
  Smartphone,
  ShieldCheck,
  Palette,
  Layers,
  Building,
} from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';

const BENEFITS = [
  {
    icon: Link,
    title: 'Acesso rápido ao perfil da empresa no Google.',
    description: 'O cliente chega direto à sua página de avaliação, sem buscar o nome do negócio.',
  },
  {
    icon: Smartphone,
    title: 'Dispensa digitar links ou procurar o estabelecimento.',
    description: 'Aproximou o celular ou leu o QR Code: o perfil abre instantaneamente.',
  },
  {
    icon: ShieldCheck,
    title: 'Tecnologia NFC e QR Code.',
    description: 'Duas formas de leitura para atender qualquer tipo de smartphone.',
  },
  {
    icon: Palette,
    title: 'Personalização com a identidade visual da sua empresa.',
    description: 'Logotipo, nome e cores da sua marca impressos na placa.',
  },
  {
    icon: Layers,
    title: 'Material de acrílico com acabamento premium.',
    description: 'Placa resistente, elegante e feita para durar no balcão ou recepção.',
  },
  {
    icon: Building,
    title: 'Ideal para balcões, recepções, caixas e mesas.',
    description: 'Compacta e profissional, encaixa em qualquer ponto de atendimento.',
  },
];

export function Benefits() {
  return (
    <Section id="beneficios" padding="xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="inline-block px-4 py-2 rounded-full bg-primary-light text-primary-light font-semibold text-sm mb-4">
          Valor agregado
        </span>
        <h2 className="section-title">Uma pequena solução que valoriza seu negócio.</h2>
        <p className="section-subtitle">
          Mais avaliações significam mais visibilidade, mais confiança e mais
          clientes para o seu negócio.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {BENEFITS.map((benefit, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="h-full flex flex-col">
              <div className="w-12 h-12 bg-neutral-50 rounded-2xl flex items-center justify-center mb-6 text-primary-light">
                <benefit.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-primary-dark mb-3 leading-tight">
                {benefit.title}
              </h3>
              <p className="text-neutral-600 leading-relaxed flex-1">
                {benefit.description}
              </p>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}