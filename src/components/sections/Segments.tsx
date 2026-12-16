import { motion } from 'framer-motion';
import {
  Utensils,
  Scissors,
  Stethoscope,
  Store,
  Wrench,
  Bed,
  Dumbbell,
  PawPrint,
  Briefcase,
} from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';

const SEGMENTS = [
  { name: 'Restaurantes e hamburguerias', icon: Utensils },
  { name: 'Salões de beleza', icon: Scissors },
  { name: 'Clínicas e consultórios', icon: Stethoscope },
  { name: 'Lojas e comércios', icon: Store },
  { name: 'Oficinas mecânicas', icon: Wrench },
  { name: 'Hotéis e pousadas', icon: Bed },
  { name: 'Academias', icon: Dumbbell },
  { name: 'Pet shops', icon: PawPrint },
  { name: 'Prestadores de serviços', icon: Briefcase },
];

export function Segments() {
  return (
    <Section id="para-quem-e" padding="xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="inline-block px-4 py-2 rounded-full bg-primary-light text-primary-light font-semibold text-sm mb-4">
          Segmentos atendidos
        </span>
        <h2 className="section-title">Qualquer negócio pode facilitar o caminho até uma avaliação!</h2>
        <p className="section-subtitle">
          Se você atende clientes presencialmente, nossas placas são para você.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SEGMENTS.map((segment, index) => (
          <motion.div
            key={segment.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
          >
            <Card className="p-6 text-center cursor-default">
              <div className="w-10 h-10 bg-neutral-50 rounded-xl flex items-center justify-center mx-auto mb-4 text-primary-light">
                <segment.icon className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-primary-dark">{segment.name}</h3>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}