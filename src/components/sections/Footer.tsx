export function Footer() {
  return (
    <footer className="bg-neutral-50 border-t border-neutral-100 pt-12 pb-8">
      <div className="container-page text-center">
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-7 h-7 bg-accent rounded-lg flex items-center justify-center shadow-lg shadow-accent/30">
            <span className="text-white font-bold text-xs tracking-wider">G</span>
          </div>
          <span className="font-bold text-lg tracking-tight text-primary-dark">Placas Google</span>
        </div>
        <p className="text-neutral-500 text-sm mb-8">
          Placas de avaliação NFC e QR Code para facilitar avaliações no Google.
        </p>
        <p className="text-neutral-400 text-xs">
          &copy; {new Date().getFullYear()} Placas Google. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}