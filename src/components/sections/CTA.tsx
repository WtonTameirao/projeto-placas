import { motion } from 'framer-motion';
import { Phone, ArrowRight, Sparkles } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '@/lib/utils';

export function CTA() {
  return (
    <Section id="cta-final" padding="xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center"
      >
        <div className="relative w-16 h-16 mx-auto mb-8 bg-accent rounded-3xl flex items-center justify-center shadow-lg shadow-accent/40">
          <Sparkles className="w-8 h-8 text-white" />
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-primary-dark leading-tight mb-6">
          Seu próximo cliente pode estar lendo uma avaliação agora.
          <br />
          Facilite o caminho para a próxima!
        </h2>

        <p className="text-neutral-600 text-lg md:text-xl mb-10 leading-relaxed">
          Peça sua placa personalizada e leve mais praticidade para o seu negócio.
        </p>

        <Button
          variant="whatsapp"
          size="lg"
          as="a"
          href={getWhatsAppUrl(WHATSAPP_MESSAGES.cta)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full md:w-auto px-12"
        >
          <Phone className="w-5 h-5" />
          Fazer meu pedido pelo WhatsApp <ArrowRight className="w-5 h-5" />
        </Button>
      </motion.div>
    </Section>
  );
}