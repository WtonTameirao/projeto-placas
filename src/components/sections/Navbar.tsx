import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Como funciona', href: 'como-funciona' },
  { label: 'Benefícios', href: 'beneficios' },
  { label: 'Produto', href: 'produto' },
  { label: 'Para quem é', href: 'para-quem-e' },
  { label: 'Oferta', href: 'oferta' },
  { label: 'FAQ', href: 'perguntas-frequentes' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = () => {
    setScrolled(window.scrollY > 20);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-neutral-100'
          : 'bg-transparent'
      )}
    >
      <div className="container-page">
        <div className="flex items-center justify-between h-20 md:h-24">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-xl flex items-center justify-center shadow-lg shadow-accent/30">
              <span className="text-white font-bold text-xs tracking-wider">G</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-primary-dark">Placas Google</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                activeClass="text-accent"
                to={item.href}
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                className="text-sm font-medium text-neutral-600 hover:text-accent transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Button variant="whatsapp" size="sm">
              <Phone className="w-4 h-4" /> WhatsApp
            </Button>
          </div>

          <button
            className="md:hidden p-2 text-neutral-600 hover:text-primary-dark"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden fixed inset-0 bg-white/95 backdrop-blur z-40 transform transition-transform duration-300">
          <div className="container-page flex flex-col justify-between min-h-full p-6 md:p-8">
            <div>
              <div className="flex items-center gap-2 mb-8">
                <div className="w-8 h-8 bg-accent rounded-xl flex items-center justify-center shadow-lg shadow-accent/30">
                  <span className="text-white font-bold text-xs tracking-wider">G</span>
                </div>
                <span className="font-bold text-xl tracking-tight text-primary-dark">Placas Google</span>
              </div>
              <nav className="space-y-4">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    activeClass="text-accent"
                    to={item.href}
                    spy={true}
                    smooth={true}
                    offset={-80}
                    duration={500}
                    onClick={() => setIsOpen(false)}
                    className="block text-lg font-medium text-neutral-600 hover:text-accent transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-8 flex items-center gap-3">
                <Button variant="whatsapp" className="flex-1">
                  <Phone className="w-5 h-5" /> WhatsApp
                </Button>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-neutral-200 text-center text-sm text-neutral-500">
              &copy; {new Date().getFullYear()} Placas Google. Todos os direitos reservados.
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}