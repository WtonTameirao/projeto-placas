import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { Smartphone, Wifi, QrCode, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '@/lib/utils';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Decorative gradient blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-accent/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-primary/5 rounded-full blur-[120px] -z-10" />

      <div className="container-page grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-light text-accent font-semibold text-sm border border-accent/20"
          >
            <Sparkles className="w-4 h-4" />
            Tecnologia NFC e QR Code
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-dark leading-tight tracking-tight"
          >
            Transforme cada atendimento em uma oportunidade de receber mais
            <br />
            avaliações no Google!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-neutral-600 text-lg md:text-xl max-w-lg leading-relaxed mb-8"
          >
            Com nossas placas inteligentes NFC e QR Code, seus clientes podem
            acessar seu perfil e deixar uma avaliação de maneira simples e rápida.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 items-center"
          >
            <Button
              variant="primary"
              size="lg"
              as="a"
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.hero)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              Quero minha placa <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              as={Link}
              to="como-funciona"
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              className="w-full sm:w-auto"
            >
              Ver como funciona
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative flex items-center justify-center"
        >
          {/* Mock visual: placa acrílica + smartphone */}
          <div className="relative w-full max-w-sm">
            {/* Placa de acrílico cristal */}
            <div className="absolute inset-0 bg-gradient-to-b from-white to-neutral-100 border-2 border-neutral-200 rounded-3xl shadow-elevated rotate-[-8deg]">
              {/* Superfície da placa */}
              <div className="absolute inset-2 bg-white/80 backdrop-blur-sm rounded-[calc(3rem-8px)] border border-white/60 overflow-hidden">
                <div className="h-full flex flex-col items-center justify-center p-8 text-center">
                  <div className="mb-4">
                    <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mb-3 shadow-lg shadow-accent/40">
                      <span className="text-white font-bold text-lg">G</span>
                    </div>
                    <div className="text-primary-dark font-bold text-xl tracking-tight">Seu Negócio</div>
                    <div className="text-neutral-500 text-sm mt-1">Deixe sua avaliação no Google</div>
                  </div>
                  <div className="flex items-center justify-center gap-4 text-neutral-400 text-xs uppercase tracking-widest font-medium">
                    <div className="flex items-center gap-1">
                      <Wifi className="w-3 h-3" />
                      <span>NFC</span>
                    </div>
                    <div className="w-px h-4 bg-neutral-300" />
                    <div className="flex items-center gap-1">
                      <QrCode className="w-3 h-3" />
                      <span>QR Code</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Sombra/reflexo da placa */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-black/10 blur-xl rounded-full" />
            </div>

            {/* Smartphone aproximando */}
            <div className="absolute -top-16 -right-8 w-24 h-48 bg-neutral-900 rounded-3xl shadow-2xl border-4 border-white transform rotate-[20deg]">
              <div className="absolute inset-1 bg-[#1a1a1a] rounded-[calc(3rem-2px)] overflow-hidden">
                <div className="h-full flex flex-col items-center justify-center p-4">
                  <div className="w-10 h-10 bg-neutral-800 rounded-full mb-3" />
                  <div className="w-24 h-16 bg-neutral-700 rounded-lg mb-2" />
                  <div className="w-12 h-1 bg-neutral-700 rounded-full mb-1" />
                  <div className="w-8 h-1 bg-neutral-700 rounded-full" />
                </div>
              </div>
              {/* Linha NFC */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-32 h-32 border-2 border-accent rounded-full animate-[pulse_2s_ease-in-out_infinite] opacity-50" />
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-20 h-20 border-2 border-accent/50 rounded-full animate-[pulse_2s_ease-in-out_infinite] opacity-30 delay-500" />
              <Smartphone className="absolute -top-12 left-1/2 -translate-x-1/2 w-6 h-6 text-accent drop-shadow-lg" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Indicador de scroll */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-neutral-400">
        <span className="sr-only">Role para baixo</span>
      </div>
    </section>
  );
}