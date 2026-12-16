import { motion } from 'framer-motion';
import { QrCode, Wifi, Palette, Sparkles } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';

interface Feature {
  icon: React.ElementType;
  label: string;
}

const FEATURES: Feature[] = [
  { icon: Sparkles, label: 'Acrílico cristal' },
  { icon: Palette, label: 'Impressão personalizada' },
  { icon: Wifi, label: 'Tecnologia NFC' },
  { icon: QrCode, label: 'QR Code' },
  { icon: Sparkles, label: 'Acabamento elegante' },
  { icon: Palette, label: 'Nome, logotipo e link' },
];

export function Product() {
  return (
    <Section id="produto" bgVariant="neutral" padding="xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="inline-block px-4 py-2 rounded-full bg-accent-light text-accent font-semibold text-sm mb-4">
          Produto em destaque
        </span>
        <h2 className="section-title">Conheça a placa que vai transformar seu atendimento.</h2>
        <p className="section-subtitle">
          Acrílico cristal, impressão personalizada e tecnologia completa para
          facilitar avaliações no Google.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Imagem/mockup da placa */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex justify-center"
        >
          <div className="relative w-full max-w-md">
            {/* Placa principal - vista frontal */}
            <div className="relative bg-white border-2 border-neutral-200 rounded-3xl shadow-2xl p-4">
              <div className="absolute inset-2 bg-neutral-100/50 rounded-[calc(3rem-8px)] border border-white/60 overflow-hidden pointer-events-none" />
              <div className="relative h-64 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-20 h-20 bg-accent rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-accent/40">
                  <span className="text-white font-bold text-xl">G</span>
                </div>
                <div className="text-primary-dark font-bold text-xl tracking-tight">Seu Negócio</div>
                <div className="text-neutral-500 text-sm mt-1">Deixe sua avaliação no Google</div>
                <div className="mt-6 flex items-center justify-center gap-4 text-neutral-400 text-xs uppercase tracking-widest font-medium">
                  <Wifi className="w-4 h-4" />
                  <span className="flex items-center gap-1">NFC</span>
                  <QrCode className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Badge destaque */}
            <div className="absolute -top-4 -left-4 bg-accent text-white rounded-xl px-4 py-2 flex items-center gap-2 shadow-lg shadow-accent/40 animate-pulse-soft">
              <Sparkles className="w-4 h-4" />
              <span className="font-semibold text-sm">Personalize com sua marca</span>
            </div>
          </div>
        </motion.div>

        {/* Características e mockups */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="space-y-6"
        >
          <div className="space-y-4">
            {FEATURES.map((feature, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-10 h-10 bg-accent-light rounded-xl flex items-center justify-center text-accent">
                  <feature.icon className="w-5 h-5" />
                </div>
                <span className="text-neutral-700 font-medium">{feature.label}</span>
              </div>
            ))}
          </div>

          {/* Mockup em ambiente comercial */}
          <Card className="p-0 overflow-hidden">
            <div className="aspect-video bg-neutral-100 relative flex items-center justify-center overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-b from-white via-neutral-100 to-neutral-200" />
              <div className="absolute inset-2 bg-white/90 rounded-2xl border border-neutral-300 shadow-xl">
                <div className="w-16 h-16 bg-accent rounded-xl flex items-center justify-center mb-3 shadow-lg shadow-accent/40">
                  <span className="text-white font-bold text-sm">G</span>
                </div>
                <div className="text-primary-dark font-bold text-sm tracking-tight">Balcão de atendimento</div>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-primary-dark mb-1">Ambiente comercial</h3>
              <p className="text-neutral-500 text-sm">Mockup da placa em balcão de atendimento.</p>
            </div>
          </Card>
        </motion.div>
      </div>
    </Section>
  );
}