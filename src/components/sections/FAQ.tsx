import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Phone, HelpCircle } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '@/lib/utils';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: 'Como funciona a tecnologia NFC?',
    answer:
      'A NFC (Comunicação por Campo de Proximidade) permite que o celular leia informações da placa apenas aproximando o aparelho. Não é necessário instalar nenhum aplicativo — a maioria dos smartphones modernos já tem leitura nativa.',
  },
  {
    question: 'Preciso instalar algum aplicativo?',
    answer:
      'Não. Tanto a leitura NFC quanto a leitura pelo QR Code funcionam diretamente pela câmera ou pelo sistema do celular, sem instalação de apps.',
  },
  {
    question: 'Todos os celulares conseguem ler o QR Code?',
    answer:
      'Quase todos os smartphones com câmera conseguem ler o QR Code. A leitura NFC depende do recurso estar presente e ativado no aparelho. Recomendamos testar com os modelos mais usados pelos seus clientes.',
  },
  {
    question: 'Posso personalizar com minha logo?',
    answer:
      'Sim. A placa é totalmente personalizada com o nome, logotipo e link de avaliação do seu negócio, com impressão de alta qualidade no acrílico cristal.',
  },
  {
    question: 'A placa já acompanha o link de avaliação?',
    answer:
      'Sim. A placa é produzida com o seu link personalizado de avaliação do Google já configurado. Basta aproximar ou ler o QR Code para abrir o perfil.',
  },
  {
    question: 'Como faço meu pedido?',
    answer:
      'Basta clicar em um dos botões "Quero minha placa" ou "Fazer meu pedido pelo WhatsApp" e nos enviar uma mensagem. Vamos personalizar sua placa com os dados do seu negócio.',
  },
  {
    question: 'Posso comprar mais de uma unidade?',
    answer:
      'Sim. Oferecemos o Kit Empresarial com 10 unidades por R$ 140,00, ideal para negócios com vários pontos de atendimento ou franquias.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section id="perguntas-frequentes" padding="xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="inline-block px-4 py-2 rounded-full bg-primary-light text-primary-light font-semibold text-sm mb-4">
          Tire suas dúvidas
        </span>
        <h2 className="section-title">Perguntas frequentes</h2>
        <p className="section-subtitle">
          Tudo o que você precisa saber antes de pedir sua placa de avaliação.
        </p>
      </motion.div>

      <div className="max-w-3xl mx-auto space-y-3">
        {FAQS.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="overflow-hidden"
            >
              <Card className="cursor-pointer hover:border-accent/50 transition-colors group" onClick={() => setOpenIndex(isOpen ? null : index)}>
                <div className="flex items-center justify-between p-6">
                  <div>
                    <h3 className="font-bold text-primary-dark text-lg">{faq.question}</h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    } text-neutral-400 group-hover:text-accent`}
                  />
                </div>
                <AnimatePresence mode="wait">
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-6 border-t border-neutral-100"
                    >
                      <div className="flex items-start gap-3 text-neutral-600 leading-relaxed">
                        <HelpCircle className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                        <p>{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-16 text-center">
        <p className="text-neutral-600 mb-6">
          Ainda tem alguma pergunta? Fale direto conosco pelo WhatsApp.
        </p>
        <a
          href={getWhatsAppUrl(WHATSAPP_MESSAGES.cta)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-accent font-semibold hover:text-accent-dark transition-colors"
        >
          <Phone className="w-5 h-5" /> Falar pelo WhatsApp
        </a>
      </div>
    </Section>
  );
}